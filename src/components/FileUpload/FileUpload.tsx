"use client";
import * as React from 'react';
import {
  fileUploadDropzoneStyles,
  fileUploadListStyles,
  fileUploadItemStyles,
  fileUploadRemoveStyles,
} from './FileUpload.styles';

export interface FileUploadFile {
  id: string;
  name: string;
  size: number;
}

export interface FileUploadProps extends React.HTMLAttributes<HTMLDivElement> {
  files?: FileUploadFile[];
  onFilesChange?: (files: FileUploadFile[]) => void;
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  disabled?: boolean;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  (
    {
      files: controlledFiles,
      onFilesChange,
      accept,
      multiple = false,
      maxSize,
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledFiles !== undefined;
    const [internalFiles, setInternalFiles] = React.useState<FileUploadFile[]>([]);
    const [isDragActive, setIsDragActive] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const files = isControlled ? controlledFiles : internalFiles;

    const addFiles = (newFiles: FileList | null) => {
      if (!newFiles) return;
      const added: FileUploadFile[] = [];
      Array.from(newFiles).forEach((file) => {
        if (maxSize && file.size > maxSize) return;
        added.push({ id: Math.random().toString(36).slice(2, 9), name: file.name, size: file.size });
      });
      const next = multiple ? [...files, ...added] : added;
      if (!isControlled) setInternalFiles(next);
      onFilesChange?.(next);
    };

    const removeFile = (id: string) => {
      const next = files.filter((f) => f.id !== id);
      if (!isControlled) setInternalFiles(next);
      onFilesChange?.(next);
    };

    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragActive(true);
    };

    const handleDragLeave = () => {
      setIsDragActive(false);
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragActive(false);
      if (!disabled) addFiles(e.dataTransfer.files);
    };

    return (
      <div ref={ref} className={className} {...props}>
        <div
          className={fileUploadDropzoneStyles({ isDragActive })}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !disabled && inputRef.current?.click()}
          role="button"
          tabIndex={disabled ? -1 : 0}
        >
          <svg width="24" height="24" viewBox="0 0 15 15" fill="none" className="mb-2 text-veil-text-muted">
            <path d="M7.81815 1.53032C7.70118 1.42798 7.52973 1.42798 7.41277 1.53032L1.79543 6.53032C1.67846 6.63266 1.67846 6.7995 1.79543 6.90184L2.35366 7.39112C2.47062 7.49346 2.64207 7.49346 2.75904 7.39112L6.62851 4.03661V11.25C6.62851 11.3881 6.74056 11.5 6.8789 11.5H7.71224C7.85058 11.5 7.96263 11.3881 7.96263 11.25V4.03661L11.8321 7.39112C11.9491 7.49346 12.1205 7.49346 12.2375 7.39112L12.7957 6.90184C12.9127 6.7995 12.9127 6.63266 12.7957 6.53032L7.17839 1.53032H7.81815Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            <path d="M1.5 10C1.22386 10 1 10.2239 1 10.5V12.5C1 13.3284 1.67157 14 2.5 14H12.5C13.3284 14 14 13.3284 14 12.5V10.5C14 10.2239 13.7761 10 13.5 10H12.5C12.2239 10 12 10.2239 12 10.5V12H3V10.5C3 10.2239 2.77614 10 2.5 10H1.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          </svg>
          <p className="text-sm text-veil-text-secondary font-medium">Click or drag files to upload</p>
          <p className="text-xs text-veil-text-muted mt-1">{maxSize ? `Max ${formatSize(maxSize)}` : 'Any size'}</p>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>
        {files.length > 0 && (
          <div className={fileUploadListStyles()}>
            {files.map((file) => (
              <div key={file.id} className={fileUploadItemStyles()}>
                <div className="flex items-center min-w-0">
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4 text-veil-text-muted mr-2 flex-shrink-0">
                    <path d="M3 2.5C3 2.22386 3.22386 2 3.5 2H9.08579C9.21839 2 9.34557 2.05268 9.43934 2.14645L11.8536 4.56066C11.9473 4.65443 12 4.78161 12 4.91421V12.5C12 12.7761 11.7761 13 11.5 13H3.5C3.22386 13 3 12.7761 3 12.5V2.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-veil-text-primary truncate">{file.name}</span>
                  <span className="text-xs text-veil-text-muted ml-2 flex-shrink-0">{formatSize(file.size)}</span>
                </div>
                <button
                  type="button"
                  className={fileUploadRemoveStyles()}
                  onClick={() => removeFile(file.id)}
                  aria-label={`Remove ${file.name}`}
                >
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3 w-3">
                    <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
);
FileUpload.displayName = 'FileUpload';
