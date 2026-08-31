import * as React from 'react';
import {
  descriptionListStyles,
  descriptionListItemStyles,
  descriptionListTermStyles,
  descriptionListDetailStyles,
} from './DescriptionList.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type DescriptionListSlot = 'base' | 'item' | 'term' | 'detail';

export interface DescriptionItem {
  term: React.ReactNode;
  detail: React.ReactNode;
}

export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {
  items: DescriptionItem[];
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<DescriptionListSlot>;
}

export const DescriptionList = React.forwardRef<HTMLDListElement, DescriptionListProps>(
  ({ items, className, classNames, ...props }, ref) => {
    return (
      <dl ref={ref} data-slot="base" className={descriptionListStyles(cn(classNames?.base, className))} {...props}>
        {items.map((item, index) => (
          <div key={index} data-slot="item" className={cn(descriptionListItemStyles(), classNames?.item)}>
            <dt data-slot="term" className={cn(descriptionListTermStyles(), classNames?.term)}>{item.term}</dt>
            <dd data-slot="detail" className={cn(descriptionListDetailStyles(), classNames?.detail)}>{item.detail}</dd>
          </div>
        ))}
      </dl>
    );
  }
);
DescriptionList.displayName = 'DescriptionList';
