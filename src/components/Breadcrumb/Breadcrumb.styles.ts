import { cn } from '../../utils/cn';

export const listBase = 'flex flex-wrap items-center gap-1.5 break-words text-sm text-veil-text-muted';

export const itemBase = 'inline-flex items-center gap-1.5';

export const linkBase =
  'transition-colors hover:text-veil-text-primary cursor-pointer';

export const pageBase = 'font-normal text-veil-text-primary cursor-default';

export const separatorBase = 'flex items-center text-veil-text-placeholder';

export const ellipsisBase = 'flex h-6 w-6 items-center justify-center rounded-veil text-veil-text-muted';

export function breadcrumbListStyles(className?: string): string {
  return cn(listBase, className);
}

export function breadcrumbItemStyles(className?: string): string {
  return cn(itemBase, className);
}

export function breadcrumbLinkStyles(className?: string): string {
  return cn(linkBase, className);
}

export function breadcrumbPageStyles(className?: string): string {
  return cn(pageBase, className);
}

export function breadcrumbSeparatorStyles(className?: string): string {
  return cn(separatorBase, className);
}

export function breadcrumbEllipsisStyles(className?: string): string {
  return cn(ellipsisBase, className);
}
