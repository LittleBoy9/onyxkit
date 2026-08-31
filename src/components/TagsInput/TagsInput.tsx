"use client";
import * as React from 'react';
import {
  tagsInputWrapperStyles,
  tagsInputTagStyles,
  tagsInputRemoveStyles,
  tagsInputFieldStyles,
} from './TagsInput.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type TagsInputSlot = 'base' | 'tag' | 'remove' | 'input';

export interface TagsInputProps extends React.HTMLAttributes<HTMLDivElement> {
  tags?: string[];
  defaultTags?: string[];
  onTagsChange?: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
  /** Per-slot class overrides. `base` also merges with `className`. */
  classNames?: SlotClassNames<TagsInputSlot>;
}

export const TagsInput = React.forwardRef<HTMLDivElement, TagsInputProps>(
  (
    {
      tags: controlledTags,
      defaultTags = [],
      onTagsChange,
      placeholder = 'Add tag...',
      maxTags,
      className,
      classNames,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledTags !== undefined;
    const [internalTags, setInternalTags] = React.useState<string[]>(defaultTags);
    const [inputValue, setInputValue] = React.useState('');

    const tags = isControlled ? controlledTags : internalTags;

    const addTag = (value: string) => {
      const trimmed = value.trim();
      if (!trimmed) return;
      if (tags.includes(trimmed)) return;
      if (maxTags && tags.length >= maxTags) return;

      const next = [...tags, trimmed];
      if (!isControlled) setInternalTags(next);
      onTagsChange?.(next);
    };

    const removeTag = (index: number) => {
      const next = tags.filter((_, i) => i !== index);
      if (!isControlled) setInternalTags(next);
      onTagsChange?.(next);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault();
        addTag(inputValue);
        setInputValue('');
      } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
        removeTag(tags.length - 1);
      }
    };

    const handleBlur = () => {
      if (inputValue.trim()) {
        addTag(inputValue);
        setInputValue('');
      }
    };

    return (
      <div ref={ref} data-slot="base" className={tagsInputWrapperStyles(cn(classNames?.base, className))} {...props}>
        {tags.map((tag, i) => (
          <span key={`${tag}-${i}`} data-slot="tag" className={cn(tagsInputTagStyles(), classNames?.tag)}>
            {tag}
            <button
              type="button"
              data-slot="remove"
              className={cn(tagsInputRemoveStyles(), classNames?.remove)}
              onClick={() => removeTag(i)}
              aria-label={`Remove ${tag}`}
            >
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3 w-3">
                <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
            </button>
          </span>
        ))}
        {(!maxTags || tags.length < maxTags) && (
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            placeholder={tags.length === 0 ? placeholder : ''}
            data-slot="input"
            className={cn(tagsInputFieldStyles(), classNames?.input)}
          />
        )}
      </div>
    );
  }
);
TagsInput.displayName = 'TagsInput';
