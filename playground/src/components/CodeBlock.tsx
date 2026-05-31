import { useState } from 'react';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export function CodeBlock({ code, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-veil-lg border border-veil-border bg-[#0a0a0c] overflow-hidden">
      {filename && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-veil-border-subtle bg-veil-surface/30">
          <span className="text-xs text-veil-text-muted font-mono">{filename}</span>
          <button
            onClick={handleCopy}
            className="rounded-veil p-1.5 text-veil-text-muted hover:bg-veil-text-primary/[0.05] hover:text-veil-text-secondary transition-colors"
            aria-label="Copy code"
          >
            {copied ? (
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5 text-veil-success">
                <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6474 4.59198L7.39239 11.1873C7.30557 11.3262 7.16586 11.4232 7.00571 11.4559C6.84556 11.4886 6.67938 11.4537 6.54736 11.3604L3.32389 9.18943C3.04737 8.99842 2.9744 8.62204 3.16541 8.34552C3.35642 8.069 3.7328 7.99603 4.00932 8.18704L6.77667 10.0559L10.6619 3.96342C10.8508 3.67452 11.2381 3.59415 11.527 3.78305C11.5408 3.79186 11.5542 3.80118 11.567 3.81099L11.4669 3.72684Z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5">
                <path d="M1 9.50006C1 10.3285 1.67157 11.0001 2.5 11.0001H4L4 10.0001H2.5C2.22386 10.0001 2 9.7762 2 9.50006L2 2.50006C2 2.22392 2.22386 2.00006 2.5 2.00006L9.5 2.00006C9.77614 2.00006 10 2.22392 10 2.50006V4.00002H5.5C4.67157 4.00002 4 4.67159 4 5.50002V12.5C4 13.3284 4.67157 14 5.5 14H12.5C13.3284 14 14 13.3284 14 12.5V5.50002C14 4.67159 13.3284 4.00002 12.5 4.00002H11V2.50006C11 1.67163 10.3284 1.00006 9.5 1.00006H2.5C1.67157 1.00006 1 1.67163 1 2.50006V9.50006ZM5 5.50002C5 5.22388 5.22386 5.00002 5.5 5.00002H12.5C12.7761 5.00002 13 5.22388 13 5.50002V12.5C13 12.7762 12.7761 13 12.5 13H5.5C5.22386 13 5 12.7762 5 12.5V5.50002Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </div>
      )}
      <div className="relative group">
        {!filename && (
          <button
            onClick={handleCopy}
            className="absolute right-3 top-3 rounded-veil p-1.5 text-veil-text-muted opacity-0 group-hover:opacity-100 transition-opacity hover:bg-veil-text-primary/[0.05] hover:text-veil-text-secondary z-10"
            aria-label="Copy code"
          >
            {copied ? (
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5 text-veil-success">
                <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6474 4.59198L7.39239 11.1873C7.30557 11.3262 7.16586 11.4232 7.00571 11.4559C6.84556 11.4886 6.67938 11.4537 6.54736 11.3604L3.32389 9.18943C3.04737 8.99842 2.9744 8.62204 3.16541 8.34552C3.35642 8.069 3.7328 7.99603 4.00932 8.18704L6.77667 10.0559L10.6619 3.96342C10.8508 3.67452 11.2381 3.59415 11.527 3.78305C11.5408 3.79186 11.5542 3.80118 11.567 3.81099L11.4669 3.72684Z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5">
                <path d="M1 9.50006C1 10.3285 1.67157 11.0001 2.5 11.0001H4L4 10.0001H2.5C2.22386 10.0001 2 9.7762 2 9.50006L2 2.50006C2 2.22392 2.22386 2.00006 2.5 2.00006L9.5 2.00006C9.77614 2.00006 10 2.22392 10 2.50006V4.00002H5.5C4.67157 4.00002 4 4.67159 4 5.50002V12.5C4 13.3284 4.67157 14 5.5 14H12.5C13.3284 14 14 13.3284 14 12.5V5.50002C14 4.67159 13.3284 4.00002 12.5 4.00002H11V2.50006C11 1.67163 10.3284 1.00006 9.5 1.00006H2.5C1.67157 1.00006 1 1.67163 1 2.50006V9.50006ZM5 5.50002C5 5.22388 5.22386 5.00002 5.5 5.00002H12.5C12.7761 5.00002 13 5.22388 13 5.50002V12.5C13 12.7762 12.7761 13 12.5 13H5.5C5.22386 13 5 12.7762 5 12.5V5.50002Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
            )}
          </button>
        )}
        <pre className="text-sm text-veil-text-secondary font-mono overflow-x-auto p-4 leading-relaxed">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
