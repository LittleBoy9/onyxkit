import * as React from 'react';
import {
  descriptionListStyles,
  descriptionListItemStyles,
  descriptionListTermStyles,
  descriptionListDetailStyles,
} from './DescriptionList.styles';

export interface DescriptionItem {
  term: React.ReactNode;
  detail: React.ReactNode;
}

export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {
  items: DescriptionItem[];
}

export const DescriptionList = React.forwardRef<HTMLDListElement, DescriptionListProps>(
  ({ items, className, ...props }, ref) => {
    return (
      <dl ref={ref} className={descriptionListStyles(className)} {...props}>
        {items.map((item, index) => (
          <div key={index} className={descriptionListItemStyles()}>
            <dt className={descriptionListTermStyles()}>{item.term}</dt>
            <dd className={descriptionListDetailStyles()}>{item.detail}</dd>
          </div>
        ))}
      </dl>
    );
  }
);
DescriptionList.displayName = 'DescriptionList';
