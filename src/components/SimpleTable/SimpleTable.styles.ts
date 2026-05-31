import { cn } from '../../utils/cn';

export const wrapperBase = 'w-full overflow-auto rounded-veil-lg border border-veil-border';

export const tableBase = 'w-full caption-bottom text-sm';

export const headerBase = 'border-b border-veil-border bg-veil-surface/50';

export const headerCellBase =
  'h-10 px-4 text-left align-middle font-medium text-veil-text-muted text-xs uppercase tracking-wider';

export const rowBase =
  'border-b border-veil-border-subtle transition-colors hover:bg-veil-text-primary/[0.02] last:border-0';

export const cellBase = 'px-4 py-3 align-middle text-veil-text-secondary';

export const footerBase = 'border-t border-veil-border bg-veil-surface/50 font-medium text-veil-text-muted';

export function simpleTableWrapperStyles(className?: string): string {
  return cn(wrapperBase, className);
}

export function simpleTableStyles(className?: string): string {
  return cn(tableBase, className);
}

export function simpleTableHeaderStyles(className?: string): string {
  return cn(headerBase, className);
}

export function simpleTableHeaderCellStyles(className?: string): string {
  return cn(headerCellBase, className);
}

export function simpleTableRowStyles(className?: string): string {
  return cn(rowBase, className);
}

export function simpleTableCellStyles(className?: string): string {
  return cn(cellBase, className);
}

export function simpleTableFooterStyles(className?: string): string {
  return cn(footerBase, className);
}
