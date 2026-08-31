'use client';

import * as React from 'react';
import {
  dropzoneVariants, iconVariants, titleVariants, hintVariants,
  listBase, gridBase, itemBase, gridItemBase, thumbBase, gridThumbBase,
  fileNameBase, fileSizeBase, removeBase, errorBase,
  type FileUploadSize,
} from './FileUpload.styles';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type { FileUploadSize } from './FileUpload.styles';

export interface FileUploadFile {
  id: string;
  name: string;
  size: number;
  type: string;
  /** The underlying File, when it came from the picker or a drop. */
  file?: File;
  /** Object URL for image previews — revoked automatically on removal. */
  previewUrl?: string;
}

export type FileRejectionReason = 'type' | 'size' | 'count';
export interface FileRejection {
  file: File;
  reason: FileRejectionReason;
}

export type FileUploadPreview = 'none' | 'list' | 'grid';

export type FileUploadSlot =
  | 'base' | 'dropzone' | 'icon' | 'title' | 'hint' | 'input'
  | 'list' | 'item' | 'thumb' | 'fileName' | 'fileSize' | 'remove' | 'error';

export interface FileUploadProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onError' | 'title'> {
  files?: FileUploadFile[];
  onFilesChange?: (files: FileUploadFile[]) => void;
  /** Called with anything rejected by `accept`, `maxSize` or `maxFiles`. */
  onReject?: (rejections: FileRejection[]) => void;

  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  maxFiles?: number;
  disabled?: boolean;

  /** Glyph shown in the dropzone. */
  icon?: React.ReactNode;
  /** Headline inside the dropzone. Shadows the native `title` attribute. */
  title?: React.ReactNode;
  hint?: React.ReactNode;
  size?: FileUploadSize;
  /** Dropzone height — a number (px), any CSS length, or `'auto'`. */
  height?: number | string;
  /** Dropzone width. Defaults to filling its container. */
  width?: number | string;
  /** How accepted files are listed. `grid` shows image thumbnails. */
  preview?: FileUploadPreview;

  classNames?: SlotClassNames<FileUploadSlot>;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Matches a File against an `accept` string such as `image/*,.pdf`. */
function matchesAccept(file: File, accept?: string): boolean {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  return accept.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean).some((rule) => {
    if (rule.startsWith('.')) return name.endsWith(rule);
    if (rule.endsWith('/*')) return file.type.startsWith(rule.slice(0, -1));
    return file.type === rule;
  });
}

const DefaultIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3.5 15v3A2.5 2.5 0 0 0 6 20.5h12a2.5 2.5 0 0 0 2.5-2.5v-3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  (
    {
      files: controlledFiles,
      onFilesChange,
      onReject,
      accept,
      multiple = false,
      maxSize,
      maxFiles,
      disabled = false,
      icon,
      title = 'Click or drag files to upload',
      hint,
      size = 'md',
      height,
      width,
      preview = 'list',
      className,
      classNames,
      style,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledFiles !== undefined;
    const [internalFiles, setInternalFiles] = React.useState<FileUploadFile[]>([]);
    const [dragActive, setDragActive] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const files = isControlled ? controlledFiles : internalFiles;

    // Object URLs must be released or the page leaks memory.
    const createdUrls = React.useRef<string[]>([]);
    React.useEffect(
      () => () => { for (const url of createdUrls.current) URL.revokeObjectURL(url); },
      []
    );

    const commit = (next: FileUploadFile[]) => {
      if (!isControlled) setInternalFiles(next);
      onFilesChange?.(next);
    };

    const addFiles = (incoming: FileList | null) => {
      if (!incoming || disabled) return;
      const accepted: FileUploadFile[] = [];
      const rejected: FileRejection[] = [];

      for (const file of Array.from(incoming)) {
        // Drops bypass the input's own `accept`, so it is enforced here too.
        if (!matchesAccept(file, accept)) { rejected.push({ file, reason: 'type' }); continue; }
        if (maxSize && file.size > maxSize) { rejected.push({ file, reason: 'size' }); continue; }

        const isImage = file.type.startsWith('image/');
        const previewUrl = isImage && preview !== 'none' ? URL.createObjectURL(file) : undefined;
        if (previewUrl) createdUrls.current.push(previewUrl);

        accepted.push({
          id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 8)}`,
          name: file.name,
          size: file.size,
          type: file.type,
          file,
          previewUrl,
        });
      }

      let next = multiple ? [...files, ...accepted] : accepted.slice(0, 1);
      if (maxFiles && next.length > maxFiles) {
        for (const extra of next.slice(maxFiles)) {
          if (extra.file) rejected.push({ file: extra.file, reason: 'count' });
        }
        next = next.slice(0, maxFiles);
      }

      if (rejected.length) {
        const reason = rejected[0].reason;
        setError(
          reason === 'type' ? `Only ${accept} files are allowed.`
          : reason === 'size' ? `Files must be under ${formatSize(maxSize ?? 0)}.`
          : `You can upload at most ${maxFiles} file${maxFiles === 1 ? '' : 's'}.`
        );
        onReject?.(rejected);
      } else {
        setError(null);
      }

      commit(next);
    };

    const removeFile = (id: string) => {
      const target = files.find((f) => f.id === id);
      if (target?.previewUrl) {
        URL.revokeObjectURL(target.previewUrl);
        createdUrls.current = createdUrls.current.filter((u) => u !== target.previewUrl);
      }
      commit(files.filter((f) => f.id !== id));
      setError(null);
    };

    const open = () => { if (!disabled) inputRef.current?.click(); };

    const state = disabled ? 'disabled' : dragActive ? 'active' : error ? 'error' : 'idle';
    const resolvedHint =
      hint ?? [accept && `Accepts ${accept}`, maxSize && `up to ${formatSize(maxSize)}`]
        .filter(Boolean).join(' · ') ?? undefined;

    return (
      <div
        ref={ref}
        data-slot="base"
        className={cn('w-full', classNames?.base, className)}
        style={{ ...style, width }}
        {...props}
      >
        <div
          data-slot="dropzone"
          data-drag-active={dragActive || undefined}
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-disabled={disabled || undefined}
          aria-label={typeof title === 'string' ? title : 'Upload files'}
          onClick={open}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
          }}
          onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => { e.preventDefault(); setDragActive(false); addFiles(e.dataTransfer.files); }}
          style={height === 'auto' ? undefined : { height }}
          className={cn(dropzoneVariants({ size, state, clickable: !disabled }), classNames?.dropzone)}
        >
          <span data-slot="icon" className={cn(iconVariants({ size }), classNames?.icon)}>
            {icon ?? <DefaultIcon className="h-full w-full" />}
          </span>
          <p data-slot="title" className={cn(titleVariants({ size }), classNames?.title)}>{title}</p>
          {resolvedHint && (
            <p data-slot="hint" className={cn(hintVariants({ size }), classNames?.hint)}>{resolvedHint}</p>
          )}

          <input
            ref={inputRef}
            type="file"
            data-slot="input"
            className={cn('hidden', classNames?.input)}
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }}
          />
        </div>

        {error && (
          <p role="alert" data-slot="error" className={cn(errorBase, classNames?.error)}>{error}</p>
        )}

        {preview !== 'none' && files.length > 0 && (
          <div
            data-slot="list"
            className={cn(preview === 'grid' ? gridBase : listBase, classNames?.list)}
          >
            {files.map((f) => (
              <div
                key={f.id}
                data-slot="item"
                className={cn(preview === 'grid' ? gridItemBase : itemBase, classNames?.item)}
              >
                {f.previewUrl ? (
                  <img
                    src={f.previewUrl}
                    alt={f.name}
                    data-slot="thumb"
                    className={cn(preview === 'grid' ? gridThumbBase : thumbBase, classNames?.thumb)}
                  />
                ) : preview === 'list' ? (
                  <span data-slot="thumb" className={cn(thumbBase, 'flex items-center justify-center bg-veil-surface-3 text-veil-text-muted', classNames?.thumb)}>
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                      <path d="M6 3.5h7L18.5 9v11.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                      <path d="M13 3.5V9h5.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                    </svg>
                  </span>
                ) : null}

                {preview === 'list' ? (
                  <>
                    <span data-slot="fileName" className={cn(fileNameBase, 'min-w-0 flex-1', classNames?.fileName)}>{f.name}</span>
                    <span data-slot="fileSize" className={cn(fileSizeBase, classNames?.fileSize)}>{formatSize(f.size)}</span>
                    <button
                      type="button" data-slot="remove" aria-label={`Remove ${f.name}`}
                      onClick={() => removeFile(f.id)}
                      className={cn(removeBase, classNames?.remove)}
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
                        <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </button>
                  </>
                ) : (
                  <>
                    <div className="px-2 py-1.5">
                      <p data-slot="fileName" className={cn(fileNameBase, 'text-xs', classNames?.fileName)}>{f.name}</p>
                      <p data-slot="fileSize" className={cn(fileSizeBase, classNames?.fileSize)}>{formatSize(f.size)}</p>
                    </div>
                    <button
                      type="button" data-slot="remove" aria-label={`Remove ${f.name}`}
                      onClick={() => removeFile(f.id)}
                      className={cn(removeBase, 'absolute right-1 top-1 bg-veil-surface/80 opacity-0 backdrop-blur-sm transition-opacity group-hover/file:opacity-100', classNames?.remove)}
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
                        <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
);
FileUpload.displayName = 'FileUpload';
