import * as React from 'react';
import {
  timelineStyles,
  timelineItemStyles,
  timelineConnectorStyles,
  timelineDotStyles,
  timelineContentStyles,
  timelineTitleStyles,
  timelineDescriptionStyles,
  timelineTimeStyles,
} from './Timeline.styles';

export type TimelineItemVariant = 'default' | 'active' | 'success' | 'error';

export interface TimelineItemData {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  time?: React.ReactNode;
  variant?: TimelineItemVariant;
}

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  items: TimelineItemData[];
}

export const Timeline = React.forwardRef<HTMLDivElement, TimelineProps>(
  ({ items, className, ...props }, ref) => {
    return (
      <div ref={ref} className={timelineStyles(className)} {...props}>
        {items.map((item, index) => (
          <div key={item.id} className={timelineItemStyles()}>
            <div className="relative flex flex-col items-center">
              <div className={timelineDotStyles(item.variant || 'default')} />
              {index < items.length - 1 && <div className={timelineConnectorStyles()} />}
            </div>
            <div className={timelineContentStyles()}>
              <div className={timelineTitleStyles()}>{item.title}</div>
              {item.description && <div className={timelineDescriptionStyles()}>{item.description}</div>}
              {item.time && <div className={timelineTimeStyles()}>{item.time}</div>}
            </div>
          </div>
        ))}
      </div>
    );
  }
);
Timeline.displayName = 'Timeline';
