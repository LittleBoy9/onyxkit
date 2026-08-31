'use client';
import * as React from 'react';
import {
  searchInputWrapperStyles,
  searchInputStyles,
  searchInputIconStyles,
  searchInputClearStyles,
  searchInputSpinnerStyles,
  searchInputListboxStyles,
  searchInputOptionStyles,
  searchInputEmptyStyles,
  optionDescriptionBase,
  highlightBase,
} from './SearchInput.styles';
import {
  matchSuggestions,
  toSuggestion,
  type SearchMatchMode,
  type SearchSuggestion,
  type SuggestionMatch,
} from './matchSuggestions';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type { SearchMatchMode, SearchSuggestion, SuggestionMatch };

export type SearchInputSlot =
  | 'base' | 'icon' | 'input' | 'clear' | 'spinner'
  | 'listbox' | 'option' | 'optionLabel' | 'optionDescription' | 'highlight' | 'empty';

export interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onSelect'> {
  loading?: boolean;
  onClear?: () => void;
  /** Per-slot class overrides. `input` also merges with `className`. */
  classNames?: SlotClassNames<SearchInputSlot>;

  /**
   * Suggestions to offer as the query is typed. Plain strings are shorthand for
   * `{ value }`. Omit it and this stays exactly the plain search field it was.
   */
  suggestions?: readonly (string | SearchSuggestion)[];
  /**
   * How the query is matched. `fuzzy` also accepts subsequences ("crsl" finds
   * "Carousel") while still ranking exact, prefix and substring hits above them.
   */
  matchMode?: SearchMatchMode;
  caseSensitive?: boolean;
  /** Maximum suggestions shown. `0` shows every match. */
  maxSuggestions?: number;
  /** Emphasise the characters the query matched. */
  highlightMatches?: boolean;
  /** Open the list on focus, before anything is typed. */
  openOnFocus?: boolean;
  /** Rendered when the query matches nothing. Omit to show no list at all. */
  emptyMessage?: React.ReactNode;
  onSuggestionSelect?: (suggestion: SearchSuggestion) => void;
  /** Replace the built-in ranking entirely. */
  filterSuggestions?: (
    query: string,
    suggestions: readonly SearchSuggestion[]
  ) => SuggestionMatch[];
}

/** Split a label into matched / unmatched runs so hits can be emphasised. */
function highlight(
  label: string,
  indices: number[],
  className: string | undefined
): React.ReactNode {
  if (!indices.length) return label;

  const hit = new Set(indices);
  const parts: React.ReactNode[] = [];
  let run = '';
  let runIsHit = hit.has(0);

  const flush = (key: number) => {
    if (!run) return;
    parts.push(
      runIsHit ? (
        <mark key={key} data-slot="highlight" className={cn(highlightBase, className)}>
          {run}
        </mark>
      ) : (
        run
      )
    );
    run = '';
  };

  for (let i = 0; i < label.length; i++) {
    const isHit = hit.has(i);
    if (isHit !== runIsHit) {
      flush(i);
      runIsHit = isHit;
    }
    run += label[i];
  }
  flush(label.length);

  return parts;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      loading,
      onClear,
      value,
      defaultValue,
      onChange,
      className,
      classNames,
      suggestions,
      matchMode = 'fuzzy',
      caseSensitive = false,
      maxSuggestions = 8,
      highlightMatches = true,
      openOnFocus = false,
      emptyMessage,
      onSuggestionSelect,
      filterSuggestions,
      onKeyDown,
      onFocus,
      onBlur,
      id,
      ...props
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = React.useState(
      defaultValue !== undefined ? String(defaultValue) : ''
    );
    const query = isControlled ? String(value ?? '') : internalValue;
    const hasValue = query !== '';

    const hasSuggestions = suggestions !== undefined;
    const [open, setOpen] = React.useState(false);
    const [activeIndex, setActiveIndex] = React.useState(-1);

    const reactId = React.useId();
    const listboxId = `${id ?? reactId}-listbox`;

    const wrapperRef = React.useRef<HTMLDivElement>(null);

    const matches = React.useMemo(() => {
      if (!hasSuggestions) return [];
      const items = suggestions.map(toSuggestion);
      const ranked = filterSuggestions
        ? filterSuggestions(query, items)
        : matchSuggestions(query, items, {
            mode: matchMode,
            caseSensitive,
            limit: maxSuggestions,
          });
      return ranked;
    }, [
      hasSuggestions,
      suggestions,
      filterSuggestions,
      query,
      matchMode,
      caseSensitive,
      maxSuggestions,
    ]);

    // A query that matches nothing still opens the list when there is an empty
    // message to show; otherwise there would be nothing to render.
    const showList =
      hasSuggestions && open && (matches.length > 0 || emptyMessage !== undefined);

    const close = React.useCallback(() => {
      setOpen(false);
      setActiveIndex(-1);
    }, []);

    // Clicking away closes the list. Bound only while it is open.
    React.useEffect(() => {
      if (!showList) return;
      const onPointerDown = (e: PointerEvent) => {
        if (!wrapperRef.current?.contains(e.target as Node)) close();
      };
      document.addEventListener('pointerdown', onPointerDown);
      return () => document.removeEventListener('pointerdown', onPointerDown);
    }, [showList, close]);

    const commit = (match: SuggestionMatch) => {
      if (match.suggestion.disabled) return;
      if (!isControlled) setInternalValue(match.suggestion.value);
      onSuggestionSelect?.(match.suggestion);
      close();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setInternalValue(e.target.value);
      if (hasSuggestions) {
        setOpen(true);
        setActiveIndex(-1);
      }
      onChange?.(e);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(e);
      if (!hasSuggestions || e.defaultPrevented) return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!open) {
          setOpen(true);
          return;
        }
        if (!matches.length) return;
        const step = e.key === 'ArrowDown' ? 1 : -1;
        setActiveIndex((i) =>
          // From nothing selected, Down opens at the top and Up at the bottom.
          // Plain modular arithmetic sent Up to index 1 instead of the last.
          i === -1
            ? step === 1
              ? 0
              : matches.length - 1
            : (i + step + matches.length) % matches.length
        );
      } else if (e.key === 'Home' && open && matches.length) {
        e.preventDefault();
        setActiveIndex(0);
      } else if (e.key === 'End' && open && matches.length) {
        e.preventDefault();
        setActiveIndex(matches.length - 1);
      } else if (e.key === 'Enter') {
        // Only swallow Enter when it is actually choosing something, so the
        // field still submits its form the rest of the time.
        if (open && activeIndex >= 0 && matches[activeIndex]) {
          e.preventDefault();
          commit(matches[activeIndex]);
        }
      } else if (e.key === 'Escape') {
        if (open) {
          e.preventDefault();
          close();
        }
      } else if (e.key === 'Tab') {
        close();
      }
    };

    const handleClear = () => {
      if (!isControlled) setInternalValue('');
      close();
      onClear?.();
    };

    const activeId = activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined;

    return (
      <div
        ref={wrapperRef}
        data-slot="base"
        className={cn(searchInputWrapperStyles(), classNames?.base)}
      >
        <span data-slot="icon" className={cn(searchInputIconStyles(), classNames?.icon)}>
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5">
            <path d="M10 6.5C10 8.433 8.433 10 6.5 10C4.567 10 3 8.433 3 6.5C3 4.567 4.567 3 6.5 3C8.433 3 10 4.567 10 6.5ZM9.30884 10.0159C8.53901 10.6318 7.56251 11 6.5 11C4.01472 11 2 8.98528 2 6.5C2 4.01472 4.01472 2 6.5 2C8.98528 2 11 4.01472 11 6.5C11 7.56251 10.6318 8.53901 10.0159 9.30884L12.8536 12.1464C13.0488 12.3417 13.0488 12.6583 12.8536 12.8536C12.6583 13.0488 12.3417 13.0488 12.1464 12.8536L9.30884 10.0159Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          </svg>
        </span>
        <input
          ref={ref}
          id={id}
          type="search"
          data-slot="input"
          className={searchInputStyles(cn(classNames?.input, className))}
          value={isControlled ? value : internalValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={(e) => {
            if (hasSuggestions && openOnFocus) setOpen(true);
            onFocus?.(e);
          }}
          onBlur={onBlur}
          // Only claim the combobox pattern when there is a list to control.
          role={hasSuggestions ? 'combobox' : undefined}
          aria-expanded={hasSuggestions ? showList : undefined}
          aria-controls={hasSuggestions && showList ? listboxId : undefined}
          aria-autocomplete={hasSuggestions ? 'list' : undefined}
          aria-activedescendant={activeId}
          autoComplete={hasSuggestions ? 'off' : props.autoComplete}
          {...props}
        />
        {loading ? (
          <div data-slot="spinner" className={cn(searchInputSpinnerStyles(), classNames?.spinner)}>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="animate-spin h-4 w-4 text-onyx-text-muted">
              <path d="M1.94976 3.99967C1.94976 3.99967 2.81168 2.83333 4.50177 2.33333C6.19186 1.83333 7.75 2.58333 7.75 2.58333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        ) : hasValue && onClear ? (
          <button
            type="button"
            data-slot="clear"
            className={cn(searchInputClearStyles(), classNames?.clear)}
            onClick={handleClear}
            aria-label="Clear search"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5">
              <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </button>
        ) : null}

        {showList && (
          <ul
            id={listboxId}
            role="listbox"
            data-slot="listbox"
            className={cn(searchInputListboxStyles(), classNames?.listbox)}
          >
            {matches.map((match, i) => {
              const label = match.suggestion.label ?? match.suggestion.value;
              return (
                <li
                  key={`${match.suggestion.value}-${i}`}
                  id={`${listboxId}-${i}`}
                  role="option"
                  aria-selected={i === activeIndex}
                  aria-disabled={match.suggestion.disabled || undefined}
                  data-slot="option"
                  data-active={i === activeIndex}
                  className={cn(
                    searchInputOptionStyles({
                      active: i === activeIndex,
                      disabled: match.suggestion.disabled,
                    }),
                    classNames?.option
                  )}
                  // pointerdown, not click: mousedown would blur the input
                  // before the selection lands.
                  onPointerDown={(e) => {
                    e.preventDefault();
                    commit(match);
                  }}
                  onPointerEnter={() => setActiveIndex(i)}
                >
                  <span data-slot="optionLabel" className={classNames?.optionLabel}>
                    {highlightMatches
                      ? highlight(label, match.indices, classNames?.highlight)
                      : label}
                  </span>
                  {match.suggestion.description && (
                    <span
                      data-slot="optionDescription"
                      className={cn(optionDescriptionBase, classNames?.optionDescription)}
                    >
                      {match.suggestion.description}
                    </span>
                  )}
                </li>
              );
            })}

            {!matches.length && emptyMessage !== undefined && (
              <li
                data-slot="empty"
                className={cn(searchInputEmptyStyles(), classNames?.empty)}
              >
                {emptyMessage}
              </li>
            )}
          </ul>
        )}
      </div>
    );
  }
);
SearchInput.displayName = 'SearchInput';
