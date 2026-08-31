import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Button,
  Badge,
  Switch,
  Slider,
  Progress,
  Avatar,
  AvatarGroup,
  Input,
  Checkbox,
} from 'onyxkit';
import { mixHex, easeInOutCubic } from '../utils/oklab';

/**
 * Live theme studio.
 *
 * Writes straight to the `--onyx-*` custom properties on <html>, so every
 * component on the page — and the aurora behind it — recolours instantly.
 * This is the library's headline capability, made touchable.
 */

const PRESETS = [
  { name: 'Iris', accent: '#7B6BF7', secondary: '#A78BFA' },
  { name: 'Jade', accent: '#2FA084', secondary: '#5EC9A8' },
  { name: 'Ember', accent: '#F0653F', secondary: '#F79B72' },
  { name: 'Ocean', accent: '#3B82F6', secondary: '#7DB0FB' },
  { name: 'Rose', accent: '#EC4899', secondary: '#F79BC4' },
  { name: 'Citrus', accent: '#E2A93B', secondary: '#F2CB7C' },
] as const;

/** How long each preset holds before easing into the next, and the ease itself. */
const HOLD_MS = 2000;
const TWEEN_MS = 900;

// Every custom property the studio paints onto <html>. One list so the reset
// button and the unmount cleanup cannot drift apart.
const STUDIO_VARS = [
  '--onyx-accent',
  '--onyx-accent-secondary',
  '--onyx-radius',
  '--onyx-radius-lg',
] as const;

const root = () => document.documentElement;

function setVar(name: string, value: string) {
  root().style.setProperty(name, value);
}

export function ThemeStudio() {
  const [preset, setPreset] = useState<string>('Iris');
  const [hue, setHue] = useState(258);
  const [radius, setRadius] = useState(6);
  const [custom, setCustom] = useState(false);

  // Cycles the accent on its own until the visitor touches anything, at which
  // point they take over for good — an autoplay that fights the user is worse
  // than no autoplay.
  const [auto, setAuto] = useState(true);
  const stopAuto = useCallback(() => setAuto(false), []);
  const shellRef = useRef<HTMLDivElement>(null);

  const applyPreset = useCallback(
    (p: (typeof PRESETS)[number]) => {
      stopAuto();
      setPreset(p.name);
      setCustom(false);
      setVar('--onyx-accent', p.accent);
      setVar('--onyx-accent-secondary', p.secondary);
    },
    [stopAuto]
  );

  const applyHue = useCallback((h: number) => {
    stopAuto();
    setHue(h);
    setCustom(true);
    setPreset('');
    // oklch keeps perceived lightness steady as the hue sweeps
    setVar('--onyx-accent', `oklch(62% 0.19 ${h})`);
    setVar('--onyx-accent-secondary', `oklch(75% 0.13 ${h + 8})`);
  }, [stopAuto]);

  /*
   * The studio writes its accent onto <html>, which outlives this component.
   * Navigating to a component page unmounted the studio but left whatever
   * colour the auto-cycle had reached mid-tween, so every doc page inherited a
   * random accent. Give the root back to the stylesheet on the way out.
   */
  useEffect(
    () => () => {
      for (const v of STUDIO_VARS) root().style.removeProperty(v);
    },
    []
  );

  useEffect(() => {
    setVar('--onyx-radius', `${radius}px`);
    setVar('--onyx-radius-lg', `${Math.round(radius * 1.7)}px`);
  }, [radius]);

  // Auto-cycle. Pauses off-screen so it isn't writing custom properties at
  // 60fps while the visitor reads the rest of the page; a hidden tab throttles
  // rAF on its own. Skipped outright under prefers-reduced-motion.
  useEffect(() => {
    if (!auto) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const shell = shellRef.current;
    if (!shell) return;

    let index = 0;
    let raf = 0;
    let timer = 0;
    let onScreen = true;
    let stopped = false;

    const tweenTo = (next: number) => {
      const from = PRESETS[index];
      const to = PRESETS[next];
      const start = performance.now();
      setPreset(to.name);

      const frame = (now: number) => {
        if (stopped) return;
        const t = Math.min(1, (now - start) / TWEEN_MS);
        const e = easeInOutCubic(t);
        setVar('--onyx-accent', mixHex(from.accent, to.accent, e));
        setVar('--onyx-accent-secondary', mixHex(from.secondary, to.secondary, e));

        if (t < 1) {
          raf = requestAnimationFrame(frame);
        } else {
          index = next;
          schedule();
        }
      };
      raf = requestAnimationFrame(frame);
    };

    const schedule = () => {
      if (stopped) return;
      timer = window.setTimeout(() => {
        if (stopped) return;
        if (!onScreen) {
          schedule();
          return;
        }
        tweenTo((index + 1) % PRESETS.length);
      }, HOLD_MS);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
      },
      { threshold: 0.2 }
    );
    io.observe(shell);
    schedule();

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      io.disconnect();
    };
  }, [auto]);

  const reset = useCallback(() => {
    stopAuto();
    for (const v of STUDIO_VARS) root().style.removeProperty(v);
    setPreset('Iris');
    setHue(258);
    setRadius(6);
    setCustom(false);
  }, [stopAuto]);

  return (
    <div
      ref={shellRef}
      onPointerDown={stopAuto}
      onKeyDown={stopAuto}
      className="onyx-glow-border rounded-onyx-lg border border-onyx-border bg-onyx-surface/60 backdrop-blur-xl overflow-hidden"
    >
      {/* header */}
      <div className="flex items-center justify-between gap-3 border-b border-onyx-border-subtle px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-onyx-accent animate-onyx-pulse-ring" />
            <span className="relative h-2 w-2 rounded-full bg-onyx-accent" />
          </span>
          <span className="text-[13px] font-medium text-onyx-text-primary">Theme studio</span>
          <span className="hidden sm:inline text-[11px] text-onyx-text-muted">
            {auto ? '— cycling the accent; touch anything to take over' : '— everything on this page updates live'}
          </span>
        </div>
        <button
          onClick={reset}
          className="text-[11px] text-onyx-text-muted hover:text-onyx-text-primary transition-colors"
        >
          Reset
        </button>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-[minmax(0,260px)_1fr]">
        {/* ── controls ── */}
        <div className="space-y-5">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-wider text-onyx-text-muted">Accent</p>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  onClick={() => applyPreset(p)}
                  title={p.name}
                  aria-label={`${p.name} accent`}
                  aria-pressed={preset === p.name}
                  className={`h-7 w-7 rounded-full ring-2 ring-offset-2 ring-offset-onyx-surface transition-all duration-500 hover:scale-110 ${
                    preset === p.name
                      ? 'ring-onyx-text-primary/60 scale-110'
                      : 'ring-transparent'
                  }`}
                  style={{ background: `linear-gradient(140deg, ${p.accent}, ${p.secondary})` }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-wider text-onyx-text-muted">Hue</p>
              <code className="text-[11px] text-onyx-text-muted">
                {custom ? `oklch(62% .19 ${hue})` : '—'}
              </code>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              value={hue}
              onChange={(e) => applyHue(Number(e.target.value))}
              aria-label="Accent hue"
              className="h-2 w-full cursor-pointer appearance-none rounded-full outline-none
                         [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4
                         [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full
                         [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-onyx-accent
                         [&::-webkit-slider-thumb]:bg-onyx-accent-ink [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:cursor-grab"
              style={{
                background:
                  'linear-gradient(to right, oklch(62% .19 0), oklch(62% .19 60), oklch(62% .19 120), oklch(62% .19 180), oklch(62% .19 240), oklch(62% .19 300), oklch(62% .19 360))',
              }}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-wider text-onyx-text-muted">Radius</p>
              <code className="text-[11px] text-onyx-text-muted">{radius}px</code>
            </div>
            <input
              type="range"
              min={0}
              max={18}
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              aria-label="Corner radius"
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-onyx-surface-3 outline-none
                         [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4
                         [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full
                         [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-onyx-accent
                         [&::-webkit-slider-thumb]:bg-onyx-accent-ink [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:cursor-grab"
            />
          </div>

          <pre className="rounded-onyx border border-onyx-border-subtle bg-onyx-ink/60 p-3 text-[11px] leading-relaxed text-onyx-text-muted overflow-x-auto">
{`:root {
  --onyx-accent: ${custom ? `oklch(62% .19 ${hue})` : PRESETS.find((p) => p.name === preset)?.accent ?? '#7B6BF7'};
  --onyx-radius: ${radius}px;
}`}
          </pre>
        </div>

        {/* ── live preview ── */}
        <div className="rounded-onyx-lg border border-onyx-border-subtle bg-onyx-ink/40 p-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button size="sm">Primary</Button>
            <Button size="sm" variant="outline">Outline</Button>
            <Button size="sm" variant="ghost">Ghost</Button>
            <Button size="sm" variant="destructive">Delete</Button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="space-y-3">
              <Input inputSize="sm" placeholder="you@example.com" />
              <div className="flex items-center gap-4">
                <Switch defaultChecked label="Live" />
                <Checkbox defaultChecked label="Sync" />
              </div>
            </div>
            <div className="space-y-3">
              <Slider defaultValue={62} />
              <Progress value={72} />
              <AvatarGroup limit={3}>
                <Avatar name="Ada Lovelace" size="sm" />
                <Avatar name="Grace Hopper" size="sm" />
                <Avatar name="Alan Turing" size="sm" />
                <Avatar name="Katherine Johnson" size="sm" />
              </AvatarGroup>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
