"use client";
import * as React from 'react';
import type { SlotClassNames } from '../../utils/slots';
import { cn } from '../../utils/cn';
import { useFocusTrap } from '../../utils/useFocusTrap';
import { createPortal } from 'react-dom';
import {
  lightboxOverlayStyles,
  lightboxImageStyles,
  lightboxCloseStyles,
  lightboxNavStyles,
} from './Lightbox.styles';

export type LightboxSlot = 'base' | 'close' | 'prev' | 'next' | 'image' | 'counter';

export interface LightboxProps {
  /** Per-slot class overrides. */
  classNames?: SlotClassNames<LightboxSlot>;
  open: boolean;
  onClose: () => void;
  images: string[];
  currentIndex?: number;
  onIndexChange?: (index: number) => void;
}

export function Lightbox({ open, onClose, images, currentIndex = 0, onIndexChange, classNames }: LightboxProps) {
  const [internalIndex, setInternalIndex] = React.useState(currentIndex);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const index = onIndexChange !== undefined ? currentIndex : internalIndex;

  const goPrev = React.useCallback(() => {
    const next = index > 0 ? index - 1 : images.length - 1;
    if (!onIndexChange) setInternalIndex(next);
    onIndexChange?.(next);
  }, [index, images.length, onIndexChange]);

  const goNext = React.useCallback(() => {
    const next = index < images.length - 1 ? index + 1 : 0;
    if (!onIndexChange) setInternalIndex(next);
    onIndexChange?.(next);
  }, [index, images.length, onIndexChange]);

  React.useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    }
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose, goPrev, goNext]);

  /*
   * The lightbox covers the page but declared none of the modal contract:
   * opening it left focus behind the overlay, Tab walked straight out into
   * the hidden content, and closing dropped focus on <body>. Dialog,
   * AlertDialog, Drawer and Sheet all share this trap — so does this now.
   */
  useFocusTrap({ open, containerRef });

  if (!open || images.length === 0) return null;

  return createPortal(
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      data-slot="base"
      className={cn(lightboxOverlayStyles(), classNames?.base)}
      onClick={onClose}
    >
      <button
        type="button"
        data-slot="close"
        className={cn(lightboxCloseStyles(), classNames?.close)}
        onClick={onClose}
        aria-label="Close"
      >
        <svg width="20" height="20" viewBox="0 0 15 15" fill="none">
          <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            data-slot="prev"
            className={cn(lightboxNavStyles(), 'left-4', classNames?.prev)}
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            aria-label="Previous"
          >
            <svg width="20" height="20" viewBox="0 0 15 15" fill="none">
              <path d="M8.84182 3.13514C9.04327 3.32401 9.05353 3.64042 8.86465 3.84188L5.43521 7.49991L8.86465 11.1579C9.05353 11.3594 9.04327 11.6758 8.84182 11.8647C8.64036 12.0535 8.32394 12.0433 8.13508 11.8418L4.38508 7.84188C4.20488 7.64955 4.20488 7.35027 4.38508 7.15794L8.13508 3.15794C8.32394 2.95648 8.64036 2.94622 8.84182 3.13514Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </button>
          <button
            type="button"
            data-slot="next"
            className={cn(lightboxNavStyles(), 'right-4', classNames?.next)}
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            aria-label="Next"
          >
            <svg width="20" height="20" viewBox="0 0 15 15" fill="none">
              <path d="M6.1584 3.13514C5.95694 3.32401 5.94668 3.64042 6.13557 3.84188L9.56501 7.49991L6.13557 11.1579C5.94668 11.3594 5.95694 11.6758 6.1584 11.8647C6.35986 12.0535 6.67627 12.0433 6.86514 11.8418L10.6151 7.84188C10.7953 7.64955 10.7953 7.35027 10.6151 7.15794L6.86514 3.15794C6.67627 2.95648 6.35986 2.94622 6.1584 3.13514Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </button>
        </>
      )}

      <img
        src={images[index]}
        alt=""
        data-slot="image"
        className={cn(lightboxImageStyles(), classNames?.image)}
        onClick={(e) => e.stopPropagation()}
      />

      {images.length > 1 && (
        <div data-slot="counter" className={cn('absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-onyx-text-primary/70', classNames?.counter)}>
          {index + 1} / {images.length}
        </div>
      )}
    </div>,
    document.body
  );
}
