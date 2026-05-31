import { cn } from '../../utils/cn';

export const treeBase = 'w-full text-sm';

export const itemBase = 'flex flex-col';

export const nodeBase =
  'flex items-center gap-2 rounded-veil px-2 py-1.5 text-veil-text-secondary transition-colors hover:bg-veil-text-primary/[0.03] hover:text-veil-text-primary cursor-pointer select-none';

export const nodeActive = 'bg-veil-text-primary/[0.05] text-veil-text-primary';

export const expanderBase =
  'inline-flex h-4 w-4 shrink-0 items-center justify-center text-veil-text-muted transition-transform duration-150';

export const childrenBase = 'ml-4 border-l border-veil-border-subtle pl-2';

export const iconBase = 'h-4 w-4 text-veil-text-muted';

export function treeStyles(className?: string): string {
  return cn(treeBase, className);
}

export function treeItemStyles(className?: string): string {
  return cn(itemBase, className);
}

export function treeNodeStyles({ active, className }: { active?: boolean; className?: string }): string {
  return cn(nodeBase, active && nodeActive, className);
}

export function treeExpanderStyles({ expanded, className }: { expanded?: boolean; className?: string }): string {
  return cn(expanderBase, expanded && 'rotate-90', className);
}

export function treeChildrenStyles(className?: string): string {
  return cn(childrenBase, className);
}
