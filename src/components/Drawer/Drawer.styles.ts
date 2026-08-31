import { cn } from '../../utils/cn';

export const overlayBase =
  'fixed inset-0 z-50 bg-veil-overlay backdrop-blur-sm transition-opacity';

export const panelBase =
  'fixed z-50 bg-veil-surface shadow-2xl shadow-veil-overlay-heavy border-veil-border outline-none flex flex-col';

export const headerBase = 'flex items-center justify-between px-5 py-4 border-b border-veil-border-subtle';

export const titleBase = 'text-sm font-semibold text-veil-text-primary';

export const closeBase =
  'inline-flex h-7 w-7 items-center justify-center rounded-veil text-veil-text-muted hover:text-veil-text-secondary hover:bg-veil-text-primary/[0.05] transition-colors';

export const contentBase = 'flex-1 overflow-auto px-5 py-4';

export const footerBase = 'px-5 py-4 border-t border-veil-border-subtle';

export function drawerOverlayStyles(className?: string): string {
  return cn(overlayBase, className);
}

export function drawerPanelStyles({
  side = 'right',
  className,
}: {
  side?: 'top' | 'right' | 'bottom' | 'left';
  className?: string;
}): string {
  const sideClasses: Record<string, string> = {
    top: 'top-0 left-0 right-0 border-b rounded-b-veil-lg max-h-[80vh]',
    right: 'top-0 right-0 bottom-0 border-l rounded-l-veil-lg w-full max-w-sm',
    bottom: 'bottom-0 left-0 right-0 border-t rounded-t-veil-lg max-h-[80vh]',
    left: 'top-0 left-0 bottom-0 border-r rounded-r-veil-lg w-full max-w-sm',
  };
  return cn(panelBase, sideClasses[side], className);
}

export function drawerHeaderStyles(className?: string): string {
  return cn(headerBase, className);
}

export function drawerTitleStyles(className?: string): string {
  return cn(titleBase, className);
}

export function drawerCloseStyles(className?: string): string {
  return cn(closeBase, className);
}

export function drawerContentStyles(className?: string): string {
  return cn(contentBase, className);
}

export function drawerFooterStyles(className?: string): string {
  return cn(footerBase, className);
}
