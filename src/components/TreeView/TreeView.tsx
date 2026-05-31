"use client";
import * as React from 'react';
import { treeStyles, treeItemStyles, treeNodeStyles, treeExpanderStyles, treeChildrenStyles } from './TreeView.styles';

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

export interface TreeViewProps {
  nodes: TreeNode[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  defaultExpandedIds?: string[];
  className?: string;
}

export const TreeView = React.forwardRef<HTMLDivElement, TreeViewProps>(
  ({ nodes, selectedId, onSelect, defaultExpandedIds = [], className }, ref) => {
    const [expandedIds, setExpandedIds] = React.useState<Set<string>>(new Set(defaultExpandedIds));

    const toggleExpand = (id: string) => {
      setExpandedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });
    };

    const renderNode = (node: TreeNode, depth: number = 0) => {
      const hasChildren = node.children && node.children.length > 0;
      const isExpanded = expandedIds.has(node.id);
      const isSelected = selectedId === node.id;

      return (
        <div key={node.id} className={treeItemStyles()}>
          <div
            className={treeNodeStyles({ active: isSelected })}
            style={{ paddingLeft: `${depth * 12 + 8}px` }}
            onClick={() => {
              onSelect?.(node.id);
              if (hasChildren) toggleExpand(node.id);
            }}
          >
            {hasChildren && (
              <span className={treeExpanderStyles({ expanded: isExpanded })}>
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3 w-3">
                  <path d="M6.1584 3.13508C6.35985 2.94637 6.67627 2.95642 6.86511 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86511 11.8418C6.67627 12.0433 6.35985 12.0533 6.1584 11.8646C5.95694 11.6759 5.94689 11.3595 6.13561 11.158L9.565 7.49985L6.13561 3.84182C5.94689 3.64036 5.95694 3.32394 6.1584 3.13508Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                </svg>
              </span>
            )}
            {!hasChildren && <span className="w-4" />}
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4 text-veil-text-muted">
              {hasChildren ? (
                <path d="M3 2.5C3 2.22386 3.22386 2 3.5 2H9.08579C9.21839 2 9.34557 2.05268 9.43934 2.14645L11.8536 4.56066C11.9473 4.65443 12 4.78161 12 4.91421V12.5C12 12.7761 11.7761 13 11.5 13H3.5C3.22386 13 3 12.7761 3 12.5V2.5ZM3.5 3V12H11V5H8.5C8.22386 5 8 4.77614 8 4.5V3H3.5ZM9 3.70711V4H10.2929L9 3.70711Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              ) : (
                <path d="M3 2.5C3 2.22386 3.22386 2 3.5 2H9.08579C9.21839 2 9.34557 2.05268 9.43934 2.14645L11.8536 4.56066C11.9473 4.65443 12 4.78161 12 4.91421V12.5C12 12.7761 11.7761 13 11.5 13H3.5C3.22386 13 3 12.7761 3 12.5V2.5ZM3.5 3V12H11V5H8.5C8.22386 5 8 4.77614 8 4.5V3H3.5ZM9 3.70711V4H10.2929L9 3.70711Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              )}
            </svg>
            <span className="truncate">{node.label}</span>
          </div>
          {hasChildren && isExpanded && (
            <div className={treeChildrenStyles()}>
              {node.children!.map((child) => renderNode(child, depth + 1))}
            </div>
          )}
        </div>
      );
    };

    return (
      <div ref={ref} className={treeStyles(className)}>
        {nodes.map((node) => renderNode(node))}
      </div>
    );
  }
);
TreeView.displayName = 'TreeView';
