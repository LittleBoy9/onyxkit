import { useState, useEffect } from 'react';
import type { ComponentDoc } from '../data/registry';
import { CodeBlock } from './CodeBlock';
import { PropsPlayground } from './PropsPlayground';
import { playgrounds } from '../data/playgrounds';

interface DocPageProps {
  doc: ComponentDoc;
  demo: React.ReactNode;
  exampleDemos?: Record<string, React.ReactNode>;
}

function TocSidebar({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-80px 0px -60% 0px',
      threshold: 0,
    });

    for (const section of sections) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }
    observers.push(observer);

    return () => {
      for (const obs of observers) obs.disconnect();
    };
  }, [sections]);

  if (sections.length === 0) return null;

  return (
    <div className="hidden xl:block w-[220px] flex-shrink-0 pr-6">
      {/* Clears the 61px sticky header, which is semi-transparent with a
          backdrop blur — at top-8 the heading slid underneath and smeared.
          24 is the header clearance the page already uses for scroll-mt. */}
      <div className="sticky top-24">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-veil-text-muted mb-3 px-3">
          On this page
        </p>
        <nav className="space-y-px border-l border-veil-border-subtle">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`
                block pl-3 pr-2 py-1 text-[13px] transition-colors border-l-[1.5px] -ml-[1px]
                ${active === s.id
                  ? 'border-veil-accent text-veil-accent font-medium'
                  : 'border-transparent text-veil-text-muted hover:text-veil-text-secondary'
                }
              `}
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="group flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-veil-text-muted scroll-mt-24">
      {children}
      <a href={`#${id}`} onClick={(e) => e.preventDefault()} className="opacity-0 group-hover:opacity-100 transition-opacity text-veil-text-muted hover:text-veil-accent">
        <svg width="12" height="12" viewBox="0 0 15 15" fill="none"><path d="M6.1584 3.13508C6.35985 2.94637 6.67627 2.95642 6.86514 3.15766L10.6151 7.15766C10.7954 7.3502 10.7954 7.64949 10.6151 7.84203L6.86514 11.842C6.67627 12.0433 6.35985 12.0533 6.1584 11.8646C5.95694 11.6759 5.94689 11.3595 6.13576 11.158L9.565 7.49984L6.13576 3.84174C5.94689 3.64022 5.95694 3.32379 6.1584 3.13508Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" transform="rotate(90 7.5 7.5)"/></svg>
      </a>
    </h2>
  );
}

export function DocPage({ doc, demo, exampleDemos }: DocPageProps) {
  const [importCopied, setImportCopied] = useState(false);
  const hasExamples = doc.examples && doc.examples.length > 0;
  const playground = playgrounds[doc.id];

  const handleCopyImport = () => {
    navigator.clipboard.writeText(doc.import);
    setImportCopied(true);
    setTimeout(() => setImportCopied(false), 2000);
  };

  const tocSections = [
    { id: 'import', label: 'Import' },
    ...(playground ? [{ id: 'playground', label: 'Playground' }] : []),
    ...(hasExamples ? [] : [{ id: 'preview', label: 'Preview' }]),
    ...(hasExamples ? doc.examples!.map((e) => ({ id: `example-${e.id}`, label: e.title })) : []),
    ...(doc.props.length > 0 ? [{ id: 'api', label: 'API Reference' }] : []),
  ];

  return (
    <div className="flex w-full max-w-[1600px] mx-auto">
      {/* Main content. Previews, code and tables use the full column; only
          long-form prose is capped, so text keeps a readable measure. */}
      <div className="flex-1 min-w-0 px-6 py-10 lg:px-10">
        <div className="space-y-10">
          {/* ─── Header ─── */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-4xl font-bold tracking-tight text-veil-text-primary">{doc.name}</h1>
              <span className="rounded-full bg-veil-surface border border-veil-border-subtle px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-veil-text-muted">
                {doc.category}
              </span>
            </div>
            <p className="max-w-3xl text-[15px] text-veil-text-muted leading-[1.7]">{doc.description}</p>
            {doc.subComponents && doc.subComponents.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] text-veil-text-muted uppercase tracking-wider">Includes:</span>
                {doc.subComponents.map((sc) => (
                  <code key={sc} className="text-[11px] px-1.5 py-0.5 rounded bg-veil-surface border border-veil-border-subtle text-veil-text-secondary font-mono">
                    {sc}
                  </code>
                ))}
              </div>
            )}
          </div>

          {/* ─── Import ─── */}
          <div id="import" className="space-y-3 scroll-mt-24">
            <SectionHeading id="import">Import</SectionHeading>
            <div className="group relative rounded-xl border border-veil-border bg-veil-surface overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2 border-b border-veil-border-subtle bg-veil-surface/20">
                <span className="text-[11px] text-veil-text-muted font-mono">tsx</span>
                <button
                  onClick={handleCopyImport}
                  className="rounded-md p-1.5 text-veil-text-muted hover:bg-white/[0.05] hover:text-veil-text-secondary transition-colors"
                  aria-label="Copy import"
                >
                  {importCopied ? (
                    <svg width="14" height="14" viewBox="0 0 15 15" fill="none" className="text-emerald-400">
                      <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6474 4.59198L7.39239 11.1873C7.30557 11.3262 7.16586 11.4232 7.00571 11.4559C6.84556 11.4886 6.67938 11.4537 6.54736 11.3604L3.32389 9.18943C3.04737 8.99842 2.9744 8.62204 3.16541 8.34552C3.35642 8.069 3.7328 7.99603 4.00932 8.18704L6.77667 10.0559L10.6619 3.96342C10.8508 3.67452 11.2381 3.59415 11.527 3.78305C11.5408 3.79186 11.5542 3.80118 11.567 3.81099L11.4669 3.72684Z" fill="currentColor" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 15 15" fill="none">
                      <path d="M1 9.50006C1 10.3285 1.67157 11.0001 2.5 11.0001H4L4 10.0001H2.5C2.22386 10.0001 2 9.7762 2 9.50006L2 2.50006C2 2.22392 2.22386 2.00006 2.5 2.00006L9.5 2.00006C9.77614 2.00006 10 2.22392 10 2.50006V4.00002H5.5C4.67157 4.00002 4 4.67159 4 5.50002V12.5C4 13.3284 4.67157 14 5.5 14H12.5C13.3284 14 14 13.3284 14 12.5V5.50002C14 4.67159 13.3284 4.00002 12.5 4.00002H11V2.50006C11 1.67163 10.3284 1.00006 9.5 1.00006H2.5C1.67157 1.00006 1 1.67163 1 2.50006V9.50006ZM5 5.50002C5 5.22388 5.22386 5.00002 5.5 5.00002H12.5C12.7761 5.00002 13 5.22388 13 5.50002V12.5C13 12.7762 12.7761 13 12.5 13H5.5C5.22386 13 5 12.7762 5 12.5V5.50002Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              </div>
              <pre className="text-[13px] text-veil-text-secondary font-mono overflow-x-auto p-4 leading-relaxed">
                <code>{doc.import}</code>
              </pre>
            </div>
          </div>

          {/* ─── Interactive playground ─── */}
          {playground && (
            <div id="playground" className="space-y-3 scroll-mt-24">
              <SectionHeading id="playground">Playground</SectionHeading>
              <p className="max-w-3xl text-[13px] text-veil-text-muted">
                Tweak the props — the preview and the snippet update as you go.
              </p>
              {/* keyed so control state resets when you switch component */}
              <PropsPlayground key={doc.id} config={playground} />
            </div>
          )}

          {/* ─── Fallback single Preview (no examples) ─── */}
          {!hasExamples && (
            <div id="preview" className="space-y-3 scroll-mt-24">
              <SectionHeading id="preview">Preview</SectionHeading>
              <div className="rounded-xl border border-veil-border bg-veil-surface/20 p-8 min-h-[140px] flex items-center flex-wrap gap-4">
                {demo}
              </div>
            </div>
          )}

          {/* ─── Examples (each with live preview + code) ─── */}
          {hasExamples && (
            <div className="space-y-10">
              <SectionHeading id="examples">Examples</SectionHeading>
              {doc.examples!.map((example) => {
                const exampleKey = `${doc.id}/${example.id}`;
                const exampleDemo = exampleDemos?.[exampleKey];

                return (
                  <div key={example.id} id={`example-${example.id}`} className="space-y-3 scroll-mt-24">
                    <div className="space-y-1">
                      <h3 className="text-[15px] font-semibold text-veil-text-primary">{example.title}</h3>
                      {example.description && (
                        <p className="max-w-3xl text-[14px] text-veil-text-muted leading-relaxed">{example.description}</p>
                      )}
                    </div>

                    {/* Live Preview */}
                    {exampleDemo && (
                      <div className="rounded-xl border border-veil-border bg-veil-surface/20 p-8 min-h-[100px] flex items-center flex-wrap gap-4">
                        {exampleDemo}
                      </div>
                    )}

                    {/* Code */}
                    <CodeBlock code={example.code} filename="example.tsx" />
                  </div>
                );
              })}
            </div>
          )}

          {/* ─── API Reference ─── */}
          {doc.props.length > 0 && (
            <div id="api" className="space-y-4 scroll-mt-24">
              <SectionHeading id="api">API Reference</SectionHeading>
              <div className="rounded-xl border border-veil-border overflow-hidden">
                <table className="w-full text-[13px]">
                  <thead>
                    <tr className="border-b border-veil-border-subtle bg-veil-surface/40">
                      <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-veil-text-muted uppercase tracking-wider">Prop</th>
                      <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-veil-text-muted uppercase tracking-wider">Type</th>
                      <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-veil-text-muted uppercase tracking-wider">Default</th>
                      <th className="px-4 py-2.5 text-left text-[11px] font-semibold text-veil-text-muted uppercase tracking-wider">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doc.props.map((prop, i) => (
                      <tr key={prop.name} className={`border-b border-veil-border-subtle last:border-0 ${i % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.01]'}`}>
                        <td className="px-4 py-3">
                          <code className="text-[12px] font-mono text-veil-accent/90">{prop.name}</code>
                          {prop.required && (
                            <span className="ml-1 text-veil-danger text-[10px]" title="Required">*</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <code className="text-[12px] font-mono text-veil-text-muted">{prop.type}</code>
                        </td>
                        <td className="px-4 py-3">
                          <code className="text-[12px] font-mono text-orange-300/80">{prop.default || '—'}</code>
                        </td>
                        <td className="px-4 py-3 text-[13px] text-veil-text-muted leading-relaxed">{prop.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right TOC */}
      <TocSidebar sections={tocSections} />
    </div>
  );
}
