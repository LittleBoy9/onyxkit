'use client';

import * as React from 'react';

export interface TreeNode {
  id: string;
  label: React.ReactNode;
  children?: TreeNode[];
  /** Icon rendered before the label. Falls back to a folder/file glyph. */
  icon?: React.ReactNode;
  disabled?: boolean;
  /** Marks a node expandable before its children have been loaded. */
  hasChildren?: boolean;
  /** Trailing content — a count, badge or action. */
  trailing?: React.ReactNode;
}

/** A node plus the positional data ARIA and rendering need. */
export interface FlatNode {
  node: TreeNode;
  level: number;
  parentId: string | null;
  expandable: boolean;
  expanded: boolean;
  /** 1-based position among its siblings, for aria-posinset. */
  index: number;
  siblingCount: number;
}

export type TreeSelectionMode = 'none' | 'single' | 'multiple' | 'checkbox';

export function isExpandable(node: TreeNode) {
  return Boolean(node.hasChildren) || (node.children?.length ?? 0) > 0;
}

/** Depth-first walk over every node in the tree. */
export function walk(nodes: TreeNode[], visit: (node: TreeNode, parent: TreeNode | null) => void) {
  const step = (list: TreeNode[], parent: TreeNode | null) => {
    for (const n of list) {
      visit(n, parent);
      if (n.children) step(n.children, n);
    }
  };
  step(nodes, null);
}

function collectIds(node: TreeNode, out: string[] = []) {
  out.push(node.id);
  for (const c of node.children ?? []) collectIds(c, out);
  return out;
}

/** Keeps only nodes matching `query`, plus the ancestors needed to reach them. */
function filterTree(nodes: TreeNode[], query: string): { nodes: TreeNode[]; matchIds: string[] } {
  const q = query.trim().toLowerCase();
  const matchIds: string[] = [];
  if (!q) return { nodes, matchIds };

  const text = (label: React.ReactNode) => (typeof label === 'string' ? label.toLowerCase() : '');

  const prune = (list: TreeNode[]): TreeNode[] =>
    list.reduce<TreeNode[]>((acc, n) => {
      const kids = n.children ? prune(n.children) : [];
      const self = text(n.label).includes(q);
      if (self) matchIds.push(n.id);
      if (self || kids.length) acc.push({ ...n, children: kids.length ? kids : n.children && self ? n.children : kids });
      return acc;
    }, []);

  return { nodes: prune(nodes), matchIds };
}

function useControllable<V>(controlled: V | undefined, initial: V, onChange?: (v: V) => void) {
  const isControlled = controlled !== undefined;
  const [internal, setInternal] = React.useState<V>(initial);
  const value = isControlled ? controlled : internal;
  const set = React.useCallback(
    (next: V) => {
      if (!isControlled) setInternal(next);
      onChange?.(next);
    },
    [isControlled, onChange]
  );
  return [value, set] as const;
}

interface Options {
  nodes: TreeNode[];
  selectionMode: TreeSelectionMode;
  cascadeSelection: boolean;
  selectedIds?: string[];
  defaultSelectedIds: string[];
  onSelectionChange?: (ids: string[]) => void;
  expandedIds?: string[];
  defaultExpandedIds: string[];
  onExpandedChange?: (ids: string[]) => void;
  filter: string;
}

export function useTreeView({
  nodes,
  selectionMode,
  cascadeSelection,
  selectedIds,
  defaultSelectedIds,
  onSelectionChange,
  expandedIds,
  defaultExpandedIds,
  onExpandedChange,
  filter,
}: Options) {
  const [expanded, setExpanded] = useControllable(expandedIds, defaultExpandedIds, onExpandedChange);
  const [selected, setSelected] = useControllable(selectedIds, defaultSelectedIds, onSelectionChange);
  const [focusedId, setFocusedId] = React.useState<string | null>(null);

  const { nodes: visibleTree, matchIds } = React.useMemo(
    () => filterTree(nodes, filter),
    [nodes, filter]
  );

  // While filtering, every branch is open so matches are reachable.
  const effectiveExpanded = React.useMemo(() => {
    if (!filter.trim()) return expanded;
    const all: string[] = [];
    walk(visibleTree, (n) => { if (isExpandable(n)) all.push(n.id); });
    return all;
  }, [filter, expanded, visibleTree]);

  /** Visible nodes in render order — the axis for keyboard navigation. */
  const flat = React.useMemo(() => {
    const out: FlatNode[] = [];
    const step = (list: TreeNode[], level: number, parentId: string | null) => {
      list.forEach((node, i) => {
        const expandable = isExpandable(node);
        const isOpen = expandable && effectiveExpanded.includes(node.id);
        out.push({ node, level, parentId, expandable, expanded: isOpen, index: i + 1, siblingCount: list.length });
        if (isOpen && node.children) step(node.children, level + 1, node.id);
      });
    };
    step(visibleTree, 0, null);
    return out;
  }, [visibleTree, effectiveExpanded]);

  const toggleExpanded = React.useCallback(
    (id: string) => {
      setExpanded(expanded.includes(id) ? expanded.filter((e) => e !== id) : [...expanded, id]);
    },
    [expanded, setExpanded]
  );

  const expandAll = React.useCallback(() => {
    const all: string[] = [];
    walk(nodes, (n) => { if (isExpandable(n)) all.push(n.id); });
    setExpanded(all);
  }, [nodes, setExpanded]);

  const collapseAll = React.useCallback(() => setExpanded([]), [setExpanded]);

  /* ── selection ── */
  const select = React.useCallback(
    (node: TreeNode) => {
      if (node.disabled || selectionMode === 'none') return;

      if (selectionMode === 'single') {
        setSelected(selected.includes(node.id) ? [] : [node.id]);
        return;
      }

      const ids = cascadeSelection && selectionMode === 'checkbox' ? collectIds(node) : [node.id];
      const isOn = selected.includes(node.id);
      setSelected(
        isOn
          ? selected.filter((s) => !ids.includes(s))
          : [...new Set([...selected, ...ids])]
      );
    },
    [selectionMode, cascadeSelection, selected, setSelected]
  );

  /** For checkbox mode: a branch with only some descendants selected. */
  const isIndeterminate = React.useCallback(
    (node: TreeNode) => {
      if (selectionMode !== 'checkbox' || !cascadeSelection || !node.children?.length) return false;
      const ids = collectIds(node).filter((id) => id !== node.id);
      const on = ids.filter((id) => selected.includes(id)).length;
      return on > 0 && on < ids.length;
    },
    [selectionMode, cascadeSelection, selected]
  );

  /* ── keyboard: WAI-ARIA tree pattern ── */
  const moveFocus = React.useCallback(
    (delta: number) => {
      if (flat.length === 0) return;
      const current = flat.findIndex((f) => f.node.id === focusedId);
      const next = current === -1 ? 0 : Math.min(flat.length - 1, Math.max(0, current + delta));
      setFocusedId(flat[next].node.id);
    },
    [flat, focusedId]
  );

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent) => {
      const current = flat.find((f) => f.node.id === focusedId) ?? flat[0];
      if (!current) return;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault(); moveFocus(1); break;
        case 'ArrowUp':
          event.preventDefault(); moveFocus(-1); break;
        case 'Home':
          event.preventDefault(); setFocusedId(flat[0].node.id); break;
        case 'End':
          event.preventDefault(); setFocusedId(flat[flat.length - 1].node.id); break;
        case 'ArrowRight':
          event.preventDefault();
          if (current.expandable && !current.expanded) toggleExpanded(current.node.id);
          else if (current.expanded) moveFocus(1);
          break;
        case 'ArrowLeft':
          event.preventDefault();
          if (current.expandable && current.expanded) toggleExpanded(current.node.id);
          else if (current.parentId) setFocusedId(current.parentId);
          break;
        case 'Enter':
        case ' ':
          event.preventDefault(); select(current.node); break;
        case '*':
          event.preventDefault(); expandAll(); break;
        default:
          break;
      }
    },
    [flat, focusedId, moveFocus, toggleExpanded, select, expandAll]
  );

  // Keep focus on something reachable as the visible set changes.
  const activeId = focusedId && flat.some((f) => f.node.id === focusedId)
    ? focusedId
    : flat[0]?.node.id ?? null;

  return {
    flat,
    expanded: effectiveExpanded,
    selected,
    matchIds,
    activeId,
    setFocusedId,
    toggleExpanded,
    expandAll,
    collapseAll,
    select,
    isIndeterminate,
    handleKeyDown,
  };
}
