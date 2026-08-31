'use client';

import * as React from 'react';
import {
  treeRootVariants,
  nodeVariants,
  expanderVariants,
  iconVariants,
  labelBase,
  matchBase,
  trailingBase,
  checkboxBase,
  guideBase,
  emptyBase,
  type TreeViewSize,
} from './TreeView.styles';
import {
  useTreeView,
  type TreeNode,
  type TreeSelectionMode,
  type FlatNode,
} from './useTreeView';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type { TreeNode, TreeSelectionMode } from './useTreeView';
export type { TreeViewSize } from './TreeView.styles';

export type TreeViewSlot =
  | 'base' | 'item' | 'node' | 'expander' | 'checkbox' | 'icon'
  | 'label' | 'trailing' | 'children' | 'empty';

export interface TreeViewProps extends Omit<React.HTMLAttributes<HTMLUListElement>, 'onSelect'> {
  nodes: TreeNode[];

  /* selection */
  selectionMode?: TreeSelectionMode;
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  /** In checkbox mode, selecting a branch selects all of its descendants. */
  cascadeSelection?: boolean;

  /* expansion */
  expandedIds?: string[];
  defaultExpandedIds?: string[];
  onExpandedChange?: (ids: string[]) => void;

  /* filtering */
  /** Shows only matching nodes and their ancestors, auto-expanded. */
  filter?: string;

  /* presentation */
  size?: TreeViewSize;
  /** Vertical guide lines marking each level of nesting. */
  showGuides?: boolean;
  /** Indentation per level, in px. */
  indent?: number;
  emptyMessage?: React.ReactNode;

  classNames?: SlotClassNames<TreeViewSlot>;
}

/* ── default glyphs ── */
const Chevron = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={cn('h-3 w-3', className)}>
    <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const FolderGlyph = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2.5H19a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19H4.5A1.5 1.5 0 0 1 3 17.5v-11Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);
const FileGlyph = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M6 3.5h7L18.5 9v11.5A1 1 0 0 1 17.5 21h-11a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M13 3.5V9h5.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

/** Wraps the matched run of a plain-text label so it can be highlighted. */
function highlight(label: React.ReactNode, query: string) {
  if (!query.trim() || typeof label !== 'string') return label;
  const i = label.toLowerCase().indexOf(query.trim().toLowerCase());
  if (i === -1) return label;
  return (
    <>
      {label.slice(0, i)}
      <mark className={matchBase}>{label.slice(i, i + query.trim().length)}</mark>
      {label.slice(i + query.trim().length)}
    </>
  );
}

export const TreeView = React.forwardRef<HTMLUListElement, TreeViewProps>(
  (
    {
      nodes,
      selectionMode = 'single',
      selectedIds,
      defaultSelectedIds = [],
      onSelectionChange,
      cascadeSelection = true,
      expandedIds,
      defaultExpandedIds = [],
      onExpandedChange,
      filter = '',
      size = 'md',
      showGuides = true,
      indent = 16,
      emptyMessage = 'No matches.',
      className,
      classNames,
      ...props
    },
    ref
  ) => {
    const t = useTreeView({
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
    });

    const renderNode = (flat: FlatNode) => {
      const { node, level, expandable, expanded, index, siblingCount } = flat;
      const selected = t.selected.includes(node.id);
      const focused = t.activeId === node.id;
      const indeterminate = t.isIndeterminate(node);

      return (
        <li
          key={node.id}
          role="treeitem"
          aria-expanded={expandable ? expanded : undefined}
          aria-selected={selectionMode === 'none' ? undefined : selected}
          aria-disabled={node.disabled || undefined}
          aria-level={level + 1}
          aria-posinset={index}
          aria-setsize={siblingCount}
          data-slot="item"
          className={cn('relative', classNames?.item)}
        >
          {/* guides for each ancestor level */}
          {showGuides &&
            Array.from({ length: level }, (_, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={guideBase}
                style={{ left: i * indent + indent / 2 }}
              />
            ))}

          <div
            data-slot="node"
            data-selected={selected || undefined}
            tabIndex={focused ? 0 : -1}
            onFocus={() => t.setFocusedId(node.id)}
            onClick={() => {
              if (node.disabled) return;
              t.setFocusedId(node.id);
              // Selecting and expanding are separate actions: clicking the row
              // selects it, the chevron expands it.
              if (selectionMode === 'none' && expandable) t.toggleExpanded(node.id);
              else t.select(node);
            }}
            style={{ paddingLeft: level * indent + 4 }}
            className={cn(
              nodeVariants({ size, selected, disabled: node.disabled, focused }),
              classNames?.node
            )}
          >
            {expandable ? (
              <button
                type="button"
                tabIndex={-1}
                aria-label={expanded ? 'Collapse' : 'Expand'}
                data-slot="expander"
                onClick={(e) => { e.stopPropagation(); t.toggleExpanded(node.id); }}
                className={cn(expanderVariants({ size, expanded }), classNames?.expander)}
              >
                <Chevron />
              </button>
            ) : (
              <span className={cn(expanderVariants({ size }), 'pointer-events-none opacity-0')} aria-hidden="true" />
            )}

            {selectionMode === 'checkbox' && (
              <input
                type="checkbox"
                tabIndex={-1}
                aria-label={typeof node.label === 'string' ? node.label : 'Select node'}
                data-slot="checkbox"
                className={cn(checkboxBase, classNames?.checkbox)}
                checked={selected}
                disabled={node.disabled}
                ref={(el) => { if (el) el.indeterminate = indeterminate; }}
                onClick={(e) => e.stopPropagation()}
                onChange={() => t.select(node)}
              />
            )}

            <span data-slot="icon" className={cn(iconVariants({ size }), classNames?.icon)}>
              {node.icon ?? (expandable ? <FolderGlyph className="h-full w-full" /> : <FileGlyph className="h-full w-full" />)}
            </span>

            <span data-slot="label" className={cn(labelBase, classNames?.label)}>
              {highlight(node.label, filter)}
            </span>

            {node.trailing && (
              <span data-slot="trailing" className={cn(trailingBase, classNames?.trailing)}>
                {node.trailing}
              </span>
            )}
          </div>

          {expanded && node.children?.length ? (
            <ul role="group" data-slot="children" className={classNames?.children}>
              {t.flat
                .filter((f) => f.parentId === node.id)
                .map((child) => renderNode(child))}
            </ul>
          ) : null}
        </li>
      );
    };

    return (
      <ul
        ref={ref}
        role="tree"
        aria-multiselectable={selectionMode === 'multiple' || selectionMode === 'checkbox' || undefined}
        data-slot="base"
        onKeyDown={t.handleKeyDown}
        className={cn(treeRootVariants({ size }), classNames?.base, className)}
        {...props}
      >
        {t.flat.length === 0 ? (
          <li data-slot="empty" className={cn(emptyBase, classNames?.empty)}>
            {emptyMessage}
          </li>
        ) : (
          t.flat.filter((f) => f.parentId === null).map((f) => renderNode(f))
        )}
      </ul>
    );
  }
);
TreeView.displayName = 'TreeView';
