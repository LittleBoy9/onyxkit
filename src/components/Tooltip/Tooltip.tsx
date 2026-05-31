"use client";
import * as React from 'react';
import { useState, useRef, useEffect, cloneElement } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';

const tooltipBase =
  'z-50 rounded-veil border border-veil-border bg-veil-surface-elevated px-3 py-1.5 text-xs text-veil-text-secondary shadow-lg shadow-black/30';

export interface TooltipProps {
  children: React.ReactElement;
  content: React.ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  side?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
  delay?: number;
}

export function Tooltip({
  children,
  content,
  placement = 'top',
  side,
  className,
  delay = 200,
}: TooltipProps) {
  const placementProp = side ?? placement;
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const delayTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (open) {
      setMounted(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      return () => cancelAnimationFrame(raf);
    } else {
      setVisible(false);
      const timer = setTimeout(() => setMounted(false), 150);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const show = () => {
    delayTimer.current = setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    if (delayTimer.current) clearTimeout(delayTimer.current);
    setOpen(false);
  };

  const placementStyles: Record<string, React.CSSProperties> = {
    top: { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '6px' },
    bottom: { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '6px' },
    left: { right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: '6px' },
    right: { left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: '6px' },
  };

  const resolvedPlacement = placementProp;

  const trigger = cloneElement(children, {
    ref: (node: HTMLElement | null) => {
      triggerRef.current = node;
    },
    onMouseEnter: show,
    onMouseLeave: hide,
    onFocus: show,
    onBlur: hide,
  });

  return (
    <span className="relative inline-block">
      {trigger}
      {mounted &&
        createPortal(
          <div
            ref={tooltipRef}
            role="tooltip"
            className={cn(
              tooltipBase,
              'absolute transition-all duration-veil-fast',
              visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95',
              className
            )}
            style={placementStyles[resolvedPlacement]}
          >
            {content}
          </div>,
          triggerRef.current?.closest('body') || document.body
        )}
    </span>
  );
}
