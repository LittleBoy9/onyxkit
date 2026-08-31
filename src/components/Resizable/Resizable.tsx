'use client';
import * as React from 'react';
import type { SlotClassNames } from '../../utils/slots';
import {
  resizableGroupStyles,
  resizableHandleStyles,
  resizableHandleDotStyles,
  panelBase,
} from './Resizable.styles';
import { cn } from '../../utils/cn';

export type ResizableOrientation = 'horizontal' | 'vertical';

export type ResizablePanelGroupSlot = 'base';
export type ResizablePanelSlot = 'base';
export type ResizableHandleSlot = 'base' | 'grip';

/* ─────────────────────────── context ─────────────────────────── */

interface GroupContext {
  orientation: ResizableOrientation;
  sizes: number[];
  /** Per-panel bounds, indexed the same as `sizes`. */
  bounds: { min: number; max: number }[];
  startDrag: (handleIndex: number, event: React.PointerEvent) => void;
  nudge: (handleIndex: number, deltaPercent: number) => void;
  reset: () => void;
  draggingHandle: number | null;
  panelIds: string[];
  keyboardStep: number;
}

const ResizableContext = React.createContext<GroupContext | null>(null);

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);

/* ─────────────────────────── group ─────────────────────────── */

export interface ResizablePanelGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  orientation?: ResizableOrientation;
  /** Fired with the panel sizes, as percentages, whenever they change. */
  onLayout?: (sizes: number[]) => void;
  /** Percentage a handle moves per arrow key press. */
  keyboardStep?: number;
  classNames?: SlotClassNames<ResizablePanelGroupSlot>;
}

export const ResizablePanelGroup = React.forwardRef<HTMLDivElement, ResizablePanelGroupProps>(
  (
    {
      orientation = 'horizontal',
      onLayout,
      keyboardStep = 5,
      children,
      className,
      classNames,
      ...props
    },
    ref
  ) => {
    const groupRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => groupRef.current as HTMLDivElement);

    const generatedId = React.useId();

    /*
     * Panels are discovered from the children rather than registering
     * themselves during render — a render-time register() call is re-evaluated
     * on every render and inflates without bound, which is the bug that had to
     * be undone in Command.
     */
    const items = React.Children.toArray(children);
    const panelIndexes: number[] = [];
    items.forEach((child, i) => {
      if (React.isValidElement(child) && child.type === ResizablePanel) panelIndexes.push(i);
    });

    const defaults = React.useMemo(
      () =>
        panelIndexes.map((i) => {
          const el = items[i] as React.ReactElement<ResizablePanelProps>;
          return el.props.defaultSize ?? 100 / panelIndexes.length;
        }),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [panelIndexes.length]
    );

    const bounds = panelIndexes.map((i) => {
      const el = items[i] as React.ReactElement<ResizablePanelProps>;
      return { min: el.props.minSize ?? 10, max: el.props.maxSize ?? 100 };
    });

    const [sizes, setSizes] = React.useState<number[]>(defaults);

    // Adding or removing a panel has to reset the layout, or `sizes` and the
    // rendered panels fall out of step.
    React.useEffect(() => {
      setSizes((current) => (current.length === defaults.length ? current : defaults));
    }, [defaults]);

    const [draggingHandle, setDraggingHandle] = React.useState<number | null>(null);
    const panelIds = panelIndexes.map((_, i) => `${generatedId}-panel-${i}`);

    // Stable keys for the memo below — bounds and ids are rebuilt each render.
    const boundsKey = JSON.stringify(bounds);
    const panelIdsKey = panelIds.join();

    const commit = React.useCallback(
      (next: number[]) => {
        setSizes(next);
        onLayout?.(next);
      },
      [onLayout]
    );

    /** Move the boundary between panel `h` and `h + 1` by `delta` percent. */
    const applyDelta = React.useCallback(
      (h: number, delta: number, from: number[]) => {
        const a = from[h];
        const b = from[h + 1];
        if (a === undefined || b === undefined) return from;

        const pair = a + b;
        const boundsA = bounds[h];
        const boundsB = bounds[h + 1];

        // Each panel's own min/max, and the neighbour's, both constrain the move.
        const lo = Math.max(boundsA.min, pair - boundsB.max);
        const hi = Math.min(boundsA.max, pair - boundsB.min);
        if (lo > hi) return from;

        const nextA = clamp(a + delta, lo, hi);
        const next = [...from];
        next[h] = nextA;
        next[h + 1] = pair - nextA;
        return next;
      },
      [bounds]
    );

    const startDrag = React.useCallback(
      (handleIndex: number, event: React.PointerEvent) => {
        const group = groupRef.current;
        if (!group) return;

        const rect = group.getBoundingClientRect();
        const total = orientation === 'horizontal' ? rect.width : rect.height;
        if (total <= 0) return;

        const startPos = orientation === 'horizontal' ? event.clientX : event.clientY;
        const startSizes = sizes;
        const target = event.currentTarget as HTMLElement;

        // Capture is an optimisation, not a requirement: it throws for an
        // unrecognised pointer id, and letting that abort would leave the drag
        // never wired up at all.
        try {
          target.setPointerCapture(event.pointerId);
        } catch {
          /* drag still works via the listeners below */
        }
        setDraggingHandle(handleIndex);

        const onMove = (e: PointerEvent) => {
          const pos = orientation === 'horizontal' ? e.clientX : e.clientY;
          const deltaPercent = ((pos - startPos) / total) * 100;
          commit(applyDelta(handleIndex, deltaPercent, startSizes));
        };
        const onUp = () => {
          setDraggingHandle(null);
          try {
            target.releasePointerCapture?.(event.pointerId);
          } catch {
            /* nothing was captured */
          }
          target.removeEventListener('pointermove', onMove);
          target.removeEventListener('pointerup', onUp);
          target.removeEventListener('pointercancel', onUp);
        };

        // Listeners live on the captured element, so the drag survives the
        // pointer leaving the handle.
        target.addEventListener('pointermove', onMove);
        target.addEventListener('pointerup', onUp);
        target.addEventListener('pointercancel', onUp);
      },
      [orientation, sizes, commit, applyDelta]
    );

    const nudge = React.useCallback(
      (handleIndex: number, deltaPercent: number) => {
        commit(applyDelta(handleIndex, deltaPercent, sizes));
      },
      [applyDelta, sizes, commit]
    );

    const reset = React.useCallback(() => commit(defaults), [commit, defaults]);

    const context = React.useMemo<GroupContext>(
      () => ({
        orientation,
        sizes,
        bounds,
        startDrag,
        nudge,
        reset,
        draggingHandle,
        panelIds,
        keyboardStep,
      }),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [
        orientation,
        sizes,
        draggingHandle,
        startDrag,
        nudge,
        reset,
        keyboardStep,
        boundsKey,
        panelIdsKey,
      ]
    );

    // Give each Panel and Handle its index without asking them to register.
    let panelCursor = -1;
    let handleCursor = -1;
    const rendered = items.map((child) => {
      if (!React.isValidElement(child)) return child;
      if (child.type === ResizablePanel) {
        panelCursor += 1;
        return React.cloneElement(child as React.ReactElement<ResizablePanelProps>, {
          __index: panelCursor,
        } as Partial<ResizablePanelProps>);
      }
      if (child.type === ResizableHandle) {
        handleCursor += 1;
        return React.cloneElement(child as React.ReactElement<ResizableHandleProps>, {
          __index: handleCursor,
        } as Partial<ResizableHandleProps>);
      }
      return child;
    });

    return (
      <ResizableContext.Provider value={context}>
        <div
          ref={groupRef}
          data-slot="group"
          data-orientation={orientation}
          data-dragging={draggingHandle !== null || undefined}
          style={{
            // Kill text selection across the whole group mid-drag, or dragging
            // a handle selects the panel copy either side of it.
            userSelect: draggingHandle !== null ? 'none' : undefined,
          }}
          className={cn(
            resizableGroupStyles(),
            orientation === 'horizontal' ? 'flex-row' : 'flex-col',
            classNames?.base,
            className
          )}
          {...props}
        >
          {rendered}
        </div>
      </ResizableContext.Provider>
    );
  }
);
ResizablePanelGroup.displayName = 'ResizablePanelGroup';

/* ─────────────────────────── panel ─────────────────────────── */

export interface ResizablePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Starting size as a percentage. Defaults to an even split. */
  defaultSize?: number;
  /** Smallest size this panel may be squeezed to, as a percentage. */
  minSize?: number;
  /** Largest size this panel may grow to, as a percentage. */
  maxSize?: number;
  classNames?: SlotClassNames<ResizablePanelSlot>;
  /** @internal Assigned by ResizablePanelGroup. */
  __index?: number;
}

export const ResizablePanel = React.forwardRef<HTMLDivElement, ResizablePanelProps>(
  (
    // minSize/maxSize/defaultSize are read by ResizablePanelGroup straight off
    // this element's props; they are pulled out here only so they never land
    // on the DOM node as unknown attributes.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    { defaultSize, minSize, maxSize, __index, children, className, classNames, style, ...props },
    ref
  ) => {
    const ctx = React.useContext(ResizableContext);
    const index = __index ?? 0;
    const size = ctx?.sizes[index] ?? defaultSize ?? 50;

    return (
      <div
        ref={ref}
        id={ctx?.panelIds[index]}
        data-slot="panel"
        data-index={index}
        style={{
          // flex-basis carries the size; grow/shrink stay 0 so the basis is
          // authoritative and the panels cannot drift on their own.
          flex: `0 0 ${size}%`,
          // Only constrain the axis being resized — the old component set both
          // minWidth and minHeight regardless of orientation.
          ...(ctx?.orientation === 'vertical' ? { minHeight: 0 } : { minWidth: 0 }),
          ...style,
        }}
        className={cn(panelBase, classNames?.base, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
ResizablePanel.displayName = 'ResizablePanel';

/* ─────────────────────────── handle ─────────────────────────── */

export interface ResizableHandleProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onDoubleClick'> {
  /** Show the grip marker in the middle of the seam. */
  withGrip?: boolean;
  /** Reset the group to its default split. Defaults to true. */
  resetOnDoubleClick?: boolean;
  classNames?: SlotClassNames<ResizableHandleSlot>;
  /** @internal Assigned by ResizablePanelGroup. */
  __index?: number;
}

export const ResizableHandle = React.forwardRef<HTMLDivElement, ResizableHandleProps>(
  (
    { withGrip = true, resetOnDoubleClick = true, __index, className, classNames, ...props },
    ref
  ) => {
    const ctx = React.useContext(ResizableContext);
    const index = __index ?? 0;
    const orientation = ctx?.orientation ?? 'horizontal';
    const dragging = ctx?.draggingHandle === index;

    const step = ctx?.keyboardStep ?? 5;
    const onKeyDown = (e: React.KeyboardEvent) => {
      if (!ctx) return;
      const back = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
      const forward = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';

      if (e.key === back) {
        e.preventDefault();
        ctx.nudge(index, -step);
      } else if (e.key === forward) {
        e.preventDefault();
        ctx.nudge(index, step);
      } else if (e.key === 'Home') {
        e.preventDefault();
        ctx.nudge(index, -100);
      } else if (e.key === 'End') {
        e.preventDefault();
        ctx.nudge(index, 100);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        ctx.reset();
      }
    };

    const value = ctx ? Math.round(ctx.sizes[index] ?? 0) : 0;
    const min = ctx?.bounds[index]?.min ?? 0;
    const max = ctx?.bounds[index]?.max ?? 100;

    return (
      <div
        ref={ref}
        role="separator"
        tabIndex={0}
        data-slot="handle"
        data-index={index}
        data-dragging={dragging}
        aria-orientation={orientation === 'horizontal' ? 'vertical' : 'horizontal'}
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-controls={ctx?.panelIds[index]}
        aria-label={props['aria-label'] ?? 'Resize panels'}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.preventDefault();
          ctx?.startDrag(index, e);
        }}
        onDoubleClick={resetOnDoubleClick ? () => ctx?.reset() : undefined}
        onKeyDown={onKeyDown}
        className={resizableHandleStyles({
          orientation,
          className: cn(classNames?.base, className),
        })}
        {...props}
      >
        {withGrip && (
          <div
            data-slot="grip"
            className={resizableHandleDotStyles({ orientation, className: classNames?.grip })}
          />
        )}
      </div>
    );
  }
);
ResizableHandle.displayName = 'ResizableHandle';
