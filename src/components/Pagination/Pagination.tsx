import * as React from 'react';
import { paginationItemVariants, ellipsisBase, wrapperBase } from './Pagination.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type PaginationSlot = 'base' | 'item' | 'prev' | 'next' | 'ellipsis';

export interface PaginationProps extends React.HTMLAttributes<HTMLDivElement> {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  showPreviousNext?: boolean;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<PaginationSlot>;
}

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function getPaginationItems(currentPage: number, totalPages: number, siblingCount: number): (number | string)[] {
  const totalNumbers = siblingCount * 2 + 5;

  if (totalPages <= totalNumbers) {
    return range(1, totalPages);
  }

  const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
  const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

  const showLeftEllipsis = leftSiblingIndex > 2;
  const showRightEllipsis = rightSiblingIndex < totalPages - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftRange = range(1, 3 + siblingCount * 2);
    return [...leftRange, '...', totalPages];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightRange = range(totalPages - (3 + siblingCount * 2) + 1, totalPages);
    return [1, '...', ...rightRange];
  }

  const middleRange = range(leftSiblingIndex, rightSiblingIndex);
  return [1, '...', ...middleRange, '...', totalPages];
}

export const Pagination = React.forwardRef<HTMLDivElement, PaginationProps>(
  (
    { currentPage, totalPages, onPageChange, siblingCount = 1, showPreviousNext = true, className, classNames, ...props },
    ref
  ) => {
    const items = getPaginationItems(currentPage, totalPages, siblingCount);

    return (
      <div ref={ref} role="navigation" aria-label="pagination" data-slot="base" className={cn(wrapperBase, classNames?.base, className)} {...props}>
        {showPreviousNext && (
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            data-slot="prev"
            className={cn(paginationItemVariants({ variant: 'outline' }), classNames?.prev)}
            aria-label="Go to previous page"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
              <path d="M8.84182 3.13514C9.04327 3.32412 9.05348 3.64042 8.86458 3.84196L5.43521 7.49991L8.86458 11.1579C9.05348 11.3594 9.04327 11.6757 8.84182 11.8647C8.64036 12.0537 8.32407 12.0435 8.13517 11.842L4.38517 7.84196C4.20492 7.64955 4.20492 7.35027 4.38517 7.15786L8.13517 3.15786C8.32407 2.95632 8.64036 2.9461 8.84182 3.13514Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </button>
        )}

        {items.map((item, index) => {
          if (item === '...') {
            return (
              <span key={`ellipsis-${index}`} data-slot="ellipsis" className={cn(ellipsisBase, classNames?.ellipsis)} aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
                  <path d="M3.625 7.5C3.625 7.84518 3.34518 8.125 3 8.125C2.65482 8.125 2.375 7.84518 2.375 7.5C2.375 7.15482 2.65482 6.875 3 6.875C3.34518 6.875 3.625 7.15482 3.625 7.5ZM8.125 7.5C8.125 7.84518 7.84518 8.125 7.5 8.125C7.15482 8.125 6.875 7.84518 6.875 7.5C6.875 7.15482 7.15482 6.875 7.5 6.875C7.84518 6.875 8.125 7.15482 8.125 7.5ZM12.625 7.5C12.625 7.84518 12.3452 8.125 12 8.125C11.6548 8.125 11.375 7.84518 11.375 7.5C11.375 7.15482 11.6548 6.875 12 6.875C12.3452 6.875 12.625 7.15482 12.625 7.5Z" fill="currentColor" />
                </svg>
              </span>
            );
          }

          const page = item as number;
          const isActive = page === currentPage;

          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              data-slot="item"
              data-active={isActive || undefined}
              className={cn(paginationItemVariants({ variant: isActive ? 'active' : 'default' }), classNames?.item)}
              aria-label={`Go to page ${page}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {page}
            </button>
          );
        })}

        {showPreviousNext && (
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            data-slot="next"
            className={cn(paginationItemVariants({ variant: 'outline' }), classNames?.next)}
            aria-label="Go to next page"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
              <path d="M6.1584 3.13508C6.35985 2.94637 6.67627 2.95642 6.86511 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86511 11.8418C6.67627 12.0433 6.35985 12.0533 6.1584 11.8646C5.95694 11.6759 5.94689 11.3595 6.13561 11.158L9.565 7.49985L6.13561 3.84182C5.94689 3.64036 5.95694 3.32394 6.1584 3.13508Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </button>
        )}
      </div>
    );
  }
);

Pagination.displayName = 'Pagination';
