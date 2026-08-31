import { useMemo, useState } from 'react';
import type { Control, PlaygroundConfig } from '../data/playgrounds';
import { HighlightedCode } from './CodeBlock';

function defaultsOf(config: PlaygroundConfig): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  // start from `initial` when given, otherwise the component's own default
  for (const c of config.controls) out[c.prop] = c.initial ?? c.default;
  return out;
}

/** Build the JSX snippet for the current control values, omitting defaults. */
function buildSnippet(config: PlaygroundConfig, values: Record<string, unknown>, children: string) {
  const attrs: string[] = [...(config.extraAttrs ?? [])];
  for (const c of config.controls) {
    if (c.demoOnly) continue; // shapes the preview, not a real prop
    const v = values[c.prop];
    if (v === c.default) continue;
    if (c.type === 'boolean') {
      if (v) attrs.push(c.prop);
      else attrs.push(`${c.prop}={false}`);
    } else if (c.type === 'number') {
      attrs.push(`${c.prop}={${String(v)}}`);
    } else {
      if (v === '') continue;
      attrs.push(`${c.prop}="${String(v)}"`);
    }
  }

  const inner = config.snippetChildren ? config.snippetChildren(children) : children;
  const multiline = attrs.length > 1;

  // self-closing
  if (!inner) {
    return multiline
      ? `<${config.tag}\n  ${attrs.join('\n  ')}\n/>`
      : `<${config.tag}${attrs.length ? ' ' + attrs[0] : ''} />`;
  }

  const open = multiline
    ? `<${config.tag}\n  ${attrs.join('\n  ')}\n>`
    : `<${config.tag}${attrs.length ? ' ' + attrs[0] : ''}>`;

  const body = inner.includes('\n')
    ? inner.replace(/\n$/, '\n')
    : multiline
    ? `\n  ${inner}\n`
    : inner;

  return `${open}${body}</${config.tag}>`;
}

function Segmented({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-veil border border-veil-border-subtle bg-veil-ink/50 p-1">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={`rounded-veil-sm px-2.5 py-1 text-[12px] transition-colors ${
            value === o
              ? 'bg-veil-accent text-veil-accent-ink'
              : 'text-veil-text-muted hover:text-veil-text-primary'
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function ControlRow({
  control,
  value,
  onChange,
}: {
  control: Control;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  const label = control.label ?? control.prop;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-3">
        <code className="text-[12px] font-mono text-veil-accent/90">{label}</code>
        {control.type === 'number' && (
          <span className="text-[11px] tabular-nums text-veil-text-muted">{String(value)}</span>
        )}
      </div>

      {control.type === 'enum' && (
        <Segmented options={control.options} value={String(value)} onChange={onChange} />
      )}

      {/* Same geometry as the library Switch: a transparent 2px border insets the
          thumb so it travels inside the track, rather than being pushed out by
          the button's default padding. */}
      {control.type === 'boolean' && (
        <button
          role="switch"
          aria-checked={Boolean(value)}
          aria-label={label}
          onClick={() => onChange(!value)}
          className={`inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2
                      border-transparent p-0 transition-colors focus-visible:outline-none
                      focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70
                      focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink ${
            value ? 'bg-veil-accent' : 'bg-veil-surface-3'
          }`}
        >
          <span
            className={`pointer-events-none block h-4 w-4 rounded-full bg-veil-accent-ink shadow-sm
                        transition-transform duration-200 ${value ? 'translate-x-4' : 'translate-x-0'}`}
          />
        </button>
      )}

      {control.type === 'text' && (
        <input
          value={String(value ?? '')}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="w-full rounded-veil border border-veil-border bg-veil-ink/50 px-2.5 py-1.5 text-[12px] text-veil-text-primary outline-none transition-colors placeholder:text-veil-text-placeholder focus:border-veil-border-focus"
        />
      )}

      {control.type === 'number' && (
        <input
          type="range"
          min={control.min}
          max={control.max}
          step={control.step ?? 1}
          value={Number(value)}
          aria-label={label}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-veil-surface-3 outline-none
                     [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5
                     [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full
                     [&::-webkit-slider-thumb]:bg-veil-accent [&::-webkit-slider-thumb]:cursor-grab"
        />
      )}
    </div>
  );
}

export function PropsPlayground({ config }: { config: PlaygroundConfig }) {
  const [values, setValues] = useState<Record<string, unknown>>(() => defaultsOf(config));
  const [children, setChildren] = useState(config.children?.default ?? '');
  const [copied, setCopied] = useState(false);

  const snippet = useMemo(
    () => buildSnippet(config, values, children),
    [config, values, children]
  );

  const reset = () => {
    setValues(defaultsOf(config));
    setChildren(config.children?.default ?? '');
  };

  const copy = () => {
    void navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-veil-border bg-veil-surface/30">
      <div className="flex items-center justify-between border-b border-veil-border-subtle px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 rounded-full bg-veil-accent animate-veil-pulse-ring" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-veil-accent" />
          </span>
          <span className="text-[12px] font-medium text-veil-text-primary">Playground</span>
        </div>
        <button
          onClick={reset}
          className="text-[11px] text-veil-text-muted transition-colors hover:text-veil-text-primary"
        >
          Reset
        </button>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_260px] xl:grid-cols-[minmax(0,1fr)_300px]">
        {/* live preview + generated code */}
        <div className="flex min-w-0 flex-col border-b border-veil-border-subtle lg:border-b-0 lg:border-r">
          <div className="flex flex-1 min-h-[150px] items-center justify-center p-8">
            {config.render(values, children)}
          </div>
          <div className="border-t border-veil-border-subtle bg-veil-surface/10">
            {/* Header row keeps Copy out of the code's flow — it used to sit on
                top of the snippet and collide with long lines. */}
            <div className="flex items-center justify-between border-b border-veil-border-subtle px-4 py-2">
              <span className="font-mono text-[11px] text-veil-text-muted">tsx</span>
              <button
                onClick={copy}
                aria-label="Copy snippet"
                className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] text-veil-text-muted transition-colors hover:bg-veil-text-primary/[0.06] hover:text-veil-text-secondary"
              >
                {copied ? (
                  <>
                    <svg width="13" height="13" viewBox="0 0 15 15" fill="none" className="text-veil-success">
                      <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6474 4.59198L7.39239 11.1873C7.30557 11.3262 7.16586 11.4232 7.00571 11.4559C6.84556 11.4886 6.67938 11.4537 6.54736 11.3604L3.32389 9.18943C3.04737 8.99842 2.9744 8.62204 3.16541 8.34552C3.35642 8.069 3.7328 7.99603 4.00932 8.18704L6.77667 10.0559L10.6619 3.96342C10.8508 3.67452 11.2381 3.59415 11.527 3.78305C11.5408 3.79186 11.5542 3.80118 11.567 3.81099L11.4669 3.72684Z" fill="currentColor" />
                    </svg>
                    Copied
                  </>
                ) : (
                  <>
                    <svg width="13" height="13" viewBox="0 0 15 15" fill="none">
                      <path d="M1 9.50006C1 10.3285 1.67157 11.0001 2.5 11.0001H4L4 10.0001H2.5C2.22386 10.0001 2 9.7762 2 9.50006L2 2.50006C2 2.22392 2.22386 2.00006 2.5 2.00006L9.5 2.00006C9.77614 2.00006 10 2.22392 10 2.50006V4.00002H5.5C4.67157 4.00002 4 4.67159 4 5.50002V12.5C4 13.3284 4.67157 14 5.5 14H12.5C13.3284 14 14 13.3284 14 12.5V5.50002C14 4.67159 13.3284 4.00002 12.5 4.00002H11V2.50006C11 1.67163 10.3284 1.00006 9.5 1.00006H2.5C1.67157 1.00006 1 1.67163 1 2.50006V9.50006ZM5 5.50002C5 5.22388 5.22386 5.00002 5.5 5.00002H12.5C12.7761 5.00002 13 5.22388 13 5.50002V12.5C13 12.7762 12.7761 13 12.5 13H5.5C5.22386 13 5 12.7762 5 12.5V5.50002Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                    </svg>
                    Copy
                  </>
                )}
              </button>
            </div>
            <HighlightedCode code={snippet} wrap />
          </div>
        </div>

        {/* controls */}
        <div className="space-y-4 p-4">
          {config.children && (
            <ControlRow
              control={{ prop: 'children', label: config.children.label, type: 'text', default: config.children.default }}
              value={children}
              onChange={(v) => setChildren(String(v))}
            />
          )}
          {config.controls.map((c) => (
            <ControlRow
              key={c.prop}
              control={c}
              value={values[c.prop]}
              onChange={(v) => setValues((prev) => ({ ...prev, [c.prop]: v }))}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
