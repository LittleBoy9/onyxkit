import { useState } from 'react';
import type { ComponentDoc } from '../data/registry';
import { CodeBlock } from './CodeBlock';

interface DocPageProps {
  doc: ComponentDoc;
  demo: React.ReactNode;
}

export function DocPage({ doc, demo }: DocPageProps) {
  const [importCopied, setImportCopied] = useState(false);
  const hasExamples = doc.examples && doc.examples.length > 0;

  const handleCopyImport = () => {
    navigator.clipboard.writeText(doc.import);
    setImportCopied(true);
    setTimeout(() => setImportCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 space-y-12">
      {/* ─── Header ─── */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-veil-text-primary">{doc.name}</h1>
          <span className="rounded-full bg-veil-text-primary/[0.05] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-veil-text-muted border border-veil-border-subtle">
            {doc.category}
          </span>
        </div>
        <p className="text-base text-veil-text-muted leading-relaxed">{doc.description}</p>
      </div>

      {/* ─── Import ─── */}
      <div className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-veil-text-muted">Import</h2>
        <div className="group relative rounded-veil-lg border border-veil-border bg-[#0a0a0c] p-4">
          <pre className="text-sm text-veil-text-secondary font-mono overflow-x-auto">
            <code>{doc.import}</code>
          </pre>
          <button
            onClick={handleCopyImport}
            className="absolute right-3 top-3 rounded-veil p-1.5 text-veil-text-muted opacity-0 group-hover:opacity-100 transition-opacity hover:bg-veil-text-primary/[0.05] hover:text-veil-text-secondary"
            aria-label="Copy import"
          >
            {importCopied ? (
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
        {doc.subComponents && doc.subComponents.length > 0 && (
          <p className="text-xs text-veil-text-muted">
            Includes: {doc.subComponents.join(', ')}
          </p>
        )}
      </div>

      {/* ─── Live Preview ─── */}
      <div className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-veil-text-muted">
          {hasExamples ? 'Live Preview' : 'Preview'}
        </h2>
        <div className="rounded-veil-lg border border-veil-border bg-veil-surface/30 p-8">
          {demo}
        </div>
      </div>

      {/* ─── Examples ─── */}
      {hasExamples && (
        <div className="space-y-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-veil-text-muted">Examples</h2>
          {doc.examples!.map((example) => (
            <div key={example.id} className="space-y-3">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-veil-text-primary">{example.title}</h3>
                {example.description && (
                  <p className="text-sm text-veil-text-muted">{example.description}</p>
                )}
              </div>
              <CodeBlock code={example.code} />
            </div>
          ))}
        </div>
      )}

      {/* ─── API Reference ─── */}
      {doc.props.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-veil-text-muted">API Reference</h2>
          <div className="rounded-veil-lg border border-veil-border overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-veil-border-subtle bg-veil-surface/50">
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-veil-text-muted uppercase tracking-wider">Prop</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-veil-text-muted uppercase tracking-wider">Type</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-veil-text-muted uppercase tracking-wider">Default</th>
                  <th className="px-4 py-2.5 text-left text-xs font-medium text-veil-text-muted uppercase tracking-wider">Description</th>
                </tr>
              </thead>
              <tbody>
                {doc.props.map((prop) => (
                  <tr key={prop.name} className="border-b border-veil-border-subtle last:border-0">
                    <td className="px-4 py-3 font-mono text-xs text-veil-accent/80">{prop.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-veil-text-muted">{prop.type}</td>
                    <td className="px-4 py-3 font-mono text-xs text-veil-text-muted">{prop.default || '—'}</td>
                    <td className="px-4 py-3 text-xs text-veil-text-muted">{prop.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
