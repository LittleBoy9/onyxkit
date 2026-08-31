"use client";
import * as React from 'react';
import { createPortal } from 'react-dom';
import {
  tourOverlayStyles,
  tourSpotlightStyles,
  tourTooltipStyles,
  tourHeaderStyles,
  tourTitleStyles,
  tourDescriptionStyles,
  tourFooterStyles,
  tourStepStyles,
  tourNavStyles,
  tourButtonStyles,
} from './Tour.styles';

export interface TourStep {
  target: string;
  title: string;
  description: string;
}

export interface TourProps {
  steps: TourStep[];
  open: boolean;
  onClose: () => void;
  onComplete?: () => void;
}

export function Tour({ steps, open, onClose, onComplete }: TourProps) {
  if (!open || steps.length === 0) return null;
  // Mounting only while open resets `current` on every open for free.
  return <TourOverlay steps={steps} onClose={onClose} onComplete={onComplete} />;
}

function TourOverlay({
  steps,
  onClose,
  onComplete,
}: {
  steps: TourStep[];
  onClose: () => void;
  onComplete?: () => void;
}) {
  const [current, setCurrent] = React.useState(0);
  const [rect, setRect] = React.useState<DOMRect | null>(null);
  const [tooltipPos, setTooltipPos] = React.useState({ top: 0, left: 0 });

  React.useEffect(() => {
    function updatePosition() {
      const step = steps[current];
      if (!step) return;
      const el = document.querySelector(step.target);
      if (el) {
        const r = el.getBoundingClientRect();
        setRect(r);

        // Position tooltip below target by default
        const tooltipWidth = 320;
        const tooltipHeight = 180;
        let top = r.bottom + 12;
        let left = r.left + r.width / 2 - tooltipWidth / 2;

        // Clamp to viewport
        if (left < 10) left = 10;
        if (left + tooltipWidth > window.innerWidth - 10) {
          left = window.innerWidth - tooltipWidth - 10;
        }
        if (top + tooltipHeight > window.innerHeight - 10) {
          top = r.top - tooltipHeight - 12;
        }

        setTooltipPos({ top, left });
      }
    }

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [current, steps]);

  const handleNext = () => {
    if (current < steps.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      onComplete?.();
      onClose();
    }
  };

  const handlePrev = () => {
    if (current > 0) setCurrent((c) => c - 1);
  };

  /*
   * A full-screen overlay that cannot be dismissed with Escape traps the user
   * in it. Arrows walk the steps, matching the buttons.
   */
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); handleNext(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); handlePrev(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  });

  const step = steps[current];

  return createPortal(
    <div data-slot="base" className="fixed inset-0 z-50">
      {/* Dark overlay with spotlight cutout */}
      <div data-slot="overlay" data-spotlight={!!rect} className={tourOverlayStyles(!!rect)}>
        {rect && (
          <div
            data-slot="spotlight"
            className={tourSpotlightStyles()}
            style={{
              top: rect.top - 4,
              left: rect.left - 4,
              width: rect.width + 8,
              height: rect.height + 8,
            }}
          />
        )}
      </div>

      {/* Tooltip */}
      <div
        data-slot="popover"
        className={tourTooltipStyles()}
        style={{ position: 'fixed', top: tooltipPos.top, left: tooltipPos.left }}
      >
        <div data-slot="header" className={tourHeaderStyles()}>
          <h4 data-slot="title" className={tourTitleStyles()}>{step.title}</h4>
          <button
            type="button"
            onClick={onClose}
            data-slot="close"
            className="inline-flex h-6 w-6 items-center justify-center rounded-veil text-veil-text-muted hover:text-veil-text-secondary"
            aria-label="Close tour"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3 w-3">
              <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        <p data-slot="description" className={tourDescriptionStyles()}>{step.description}</p>
        <div data-slot="footer" className={tourFooterStyles()}>
          <span data-slot="step" className={tourStepStyles()}>
            {current + 1} of {steps.length}
          </span>
          <div data-slot="nav" className={tourNavStyles()}>
            {current > 0 && (
              <button type="button" className={tourButtonStyles('secondary')} onClick={handlePrev}>
                Back
              </button>
            )}
            <button type="button" className={tourButtonStyles('primary')} onClick={handleNext}>
              {current === steps.length - 1 ? 'Finish' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
