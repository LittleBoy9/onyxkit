import * as React from 'react';
import {
  rootClasses,
  itemClasses,
  indicatorClasses,
  dotVariants,
  connectorClasses,
  contentClasses,
  titleVariants,
  descriptionVariants,
  timeVariants,
  type TimelineOrientation,
  type TimelineSize,
  type TimelineItemVariant,
} from './Timeline.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type { TimelineOrientation, TimelineSize, TimelineItemVariant } from './Timeline.styles';

export type TimelineSlot =
  | 'base' | 'item' | 'indicator' | 'dot' | 'icon' | 'connector'
  | 'content' | 'title' | 'description' | 'time';

export interface TimelineItemData {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  time?: React.ReactNode;
  variant?: TimelineItemVariant;
  /** Rendered inside the dot. Sized automatically from the timeline `size`. */
  icon?: React.ReactNode;
}

export interface TimelineProps extends Omit<React.HTMLAttributes<HTMLOListElement>, 'children'> {
  items: TimelineItemData[];
  /** Axis the timeline runs along. */
  orientation?: TimelineOrientation;
  /**
   * Horizontal timelines stack vertically below the `sm` breakpoint so they
   * stay readable on narrow screens. Set false to keep them horizontal always.
   */
  responsive?: boolean;
  size?: TimelineSize;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<TimelineSlot>;
}

export const Timeline = React.forwardRef<HTMLOListElement, TimelineProps>(
  (
    {
      items,
      orientation = 'vertical',
      responsive = true,
      size = 'md',
      className,
      classNames,
      ...props
    },
    ref
  ) => {
    const layout = { orientation, responsive };

    return (
      <ol
        ref={ref}
        data-slot="base"
        data-orientation={orientation}
        className={cn(rootClasses(layout), classNames?.base, className)}
        {...props}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const variant = item.variant ?? 'default';
          return (
            <li
              key={item.id}
              data-slot="item"
              data-variant={variant}
              className={cn(itemClasses(layout), classNames?.item)}
            >
              {/* rail: dot, then a connector that grows to fill the gap */}
              <div data-slot="indicator" className={cn(indicatorClasses(layout), classNames?.indicator)}>
                <span
                  data-slot="dot"
                  className={cn(
                    dotVariants({ size, variant, filled: !item.icon }),
                    classNames?.dot
                  )}
                >
                  {/* inline-flex, not `contents`: a display:contents wrapper has no
                      box, so classNames.icon silently ignored any sizing or padding
                      a consumer set on it. The dot still sizes the svg. */}
                  {item.icon && (
                    <span
                      data-slot="icon"
                      className={cn('inline-flex items-center justify-center', classNames?.icon)}
                    >
                      {item.icon}
                    </span>
                  )}
                </span>

                {!isLast && (
                  <span
                    data-slot="connector"
                    aria-hidden="true"
                    className={cn(connectorClasses(layout), classNames?.connector)}
                  />
                )}
              </div>

              <div data-slot="content" className={cn(contentClasses(layout, isLast), classNames?.content)}>
                <div data-slot="title" className={cn(titleVariants({ size }), classNames?.title)}>
                  {item.title}
                </div>
                {item.description && (
                  <div
                    data-slot="description"
                    className={cn(descriptionVariants({ size }), classNames?.description)}
                  >
                    {item.description}
                  </div>
                )}
                {item.time && (
                  <div data-slot="time" className={cn(timeVariants({ size }), classNames?.time)}>
                    {item.time}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    );
  }
);
Timeline.displayName = 'Timeline';
