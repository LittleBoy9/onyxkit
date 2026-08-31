import { useEffect, useState } from 'react';
import {
  Button,
  Badge,
  Switch,
  Slider,
  Progress,
  CircularProgress,
  Avatar,
  AvatarGroup,
  Alert,
  AlertTitle,
  AlertDescription,
  Rating,
  Kbd,
  Toggle,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Spinner,
} from 'veil-ui';
import { registry } from '../data/registry';
import { ThemeStudio } from './ThemeStudio';
import { useReveal } from '../hooks/useReveal';
import { useCountUp } from '../hooks/useCountUp';

interface LandingPageProps {
  onExplore: () => void;
  onNavigate: (id: string) => void;
}

/* ─────────────────────────── bits ─────────────────────────── */

/* Masthead rule shared by every editorial section: index, label, rule, note. */
function SectionHead({
  index,
  label,
  title,
  note,
  children,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  note?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="veil-reveal mb-12">
      <div className="mb-7 flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-wider text-veil-accent">{index}</span>
        <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-veil-text-muted">
          {label}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-veil-border-strong to-transparent" />
        {note && (
          <span className="hidden font-mono text-[11px] tracking-wider text-veil-text-muted sm:block">
            {note}
          </span>
        )}
      </div>
      <h2 className="max-w-3xl text-[34px] font-bold leading-[1.06] tracking-tight text-veil-text-primary sm:text-[44px]">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Stat({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const { ref, value: n } = useCountUp(value);
  return (
    <div className="group relative">
      <div className="text-[46px] font-black leading-none tracking-tighter text-veil-text-primary tabular-nums sm:text-[64px]">
        <span ref={ref}>{n}</span>
        <span className="text-veil-accent">{suffix}</span>
      </div>
      <div className="mt-3 flex items-center gap-2.5">
        <span className="h-px w-5 bg-veil-accent/70" />
        <span className="text-[11px] uppercase tracking-[0.18em] text-veil-text-muted">{label}</span>
      </div>
    </div>
  );
}

function BentoCard({
  title,
  span = '',
  onClick,
  children,
}: {
  title: string;
  span?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`veil-reveal veil-glow-border group relative flex flex-col overflow-hidden rounded-veil-lg
                  border border-veil-border bg-veil-surface/50 p-5 text-left backdrop-blur-sm
                  transition-all duration-veil-slow hover:-translate-y-1
                  hover:border-veil-border-strong hover:bg-veil-surface ${span}`}
    >
      {/* Navigation target sits *behind* the preview so the live demo above stays
          interactive — nesting it around the content would nest interactive elements. */}
      <button
        type="button"
        onClick={onClick}
        aria-label={`View ${title} documentation`}
        className="absolute inset-0 z-0 rounded-veil-lg focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-veil-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-veil-ink"
      />
      <div className="pointer-events-none relative z-10 mb-4 flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-wider text-veil-text-muted">{title}</span>
        <svg
          viewBox="0 0 15 15"
          className="h-3.5 w-3.5 -translate-x-1 text-veil-text-muted opacity-0 transition-all duration-veil-base group-hover:translate-x-0 group-hover:opacity-100"
          fill="none"
        >
          <path d="M3 12L12 3M12 3H5.5M12 3v6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="relative z-10 flex flex-1 items-center">{children}</div>
    </div>
  );
}

function Feature({
  icon,
  index,
  title,
  desc,
  span = '',
  wide = false,
}: {
  icon: React.ReactNode;
  index: string;
  title: string;
  desc: string;
  span?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`veil-reveal veil-glow-border group relative overflow-hidden rounded-veil-lg border border-veil-border bg-veil-surface/40 transition-all duration-veil-slow hover:-translate-y-1 hover:bg-veil-surface ${wide ? 'p-7' : 'p-5'} ${span}`}
    >
      <span className="pointer-events-none absolute right-4 top-3 select-none font-mono text-[11px] tracking-wider text-veil-text-muted/50">
        {index}
      </span>
      <div
        className={`mb-3 inline-flex items-center justify-center rounded-veil bg-veil-accent/10 text-veil-accent transition-transform duration-veil-slow group-hover:scale-110 ${wide ? 'h-11 w-11' : 'h-9 w-9'}`}
      >
        {icon}
      </div>
      <h3
        className={`font-semibold tracking-tight text-veil-text-primary ${wide ? 'text-[20px]' : 'text-[15px]'}`}
      >
        {title}
      </h3>
      <p
        className={`mt-1.5 leading-relaxed text-veil-text-muted ${wide ? 'max-w-lg text-[14px]' : 'text-[13px]'}`}
      >
        {desc}
      </p>
    </div>
  );
}

const ICON = 'h-[18px] w-[18px]';
const icons = {
  bolt: (
    <svg viewBox="0 0 24 24" fill="none" className={ICON}>
      <path d="M13 2 4.5 13.5H11l-.5 8.5L19 10.5h-6.5L13 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  palette: (
    <svg viewBox="0 0 24 24" fill="none" className={ICON}>
      <path d="M12 21a9 9 0 1 1 9-9c0 2-1.6 3-3 3h-1.5a2 2 0 0 0-1.4 3.4c.4.5.1 1.6-1.1 1.6H12Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="8" cy="12" r="1.2" fill="currentColor" />
      <circle cx="10.5" cy="8" r="1.2" fill="currentColor" />
      <circle cx="15" cy="8.5" r="1.2" fill="currentColor" />
    </svg>
  ),
  layers: (
    <svg viewBox="0 0 24 24" fill="none" className={ICON}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="m3.5 12.5 8.5 4.7 8.5-4.7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="m3.5 16.8 8.5 4.7 8.5-4.7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" className={ICON}>
      <path d="M12 3 4.5 6v6c0 4.4 3.1 8.3 7.5 9.5 4.4-1.2 7.5-5.1 7.5-9.5V6L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="m9 12 2.2 2.2L15.5 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" fill="none" className={ICON}>
      <path d="M20 14.3A8.5 8.5 0 0 1 9.7 4a8.5 8.5 0 1 0 10.3 10.3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  keyboard: (
    <svg viewBox="0 0 24 24" fill="none" className={ICON}>
      <rect x="2.5" y="6.5" width="19" height="11" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
};

/* ───────────────────────── landing ───────────────────────── */

export function LandingPage({ onExplore, onNavigate }: LandingPageProps) {
  const reveal = useReveal<HTMLDivElement>();
  const [progress, setProgress] = useState(38);

  useEffect(() => {
    document.title = 'veil-ui — Zero-Runtime React UI Kit';
  }, []);

  // gentle movement so the progress bento cell feels alive
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const id = setInterval(() => setProgress((p) => (p >= 92 ? 24 : p + 4)), 1600);
    return () => clearInterval(id);
  }, []);

  const names = registry.map((c) => c.name);

  return (
    <div ref={reveal} className="relative min-h-screen bg-veil-ink">
      {/* ══════════ hero ══════════ */}
      <section className="relative overflow-hidden px-6 pb-24 pt-28 sm:pt-32">
        <div className="veil-aurora" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className="veil-grid" aria-hidden="true" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="animate-veil-fade-up inline-flex items-center gap-2 rounded-full border border-veil-border bg-veil-surface/60 px-3 py-1.5 backdrop-blur-md">
            <span className="flex h-4 w-4 items-center justify-center rounded bg-veil-accent text-[9px] font-bold text-veil-accent-ink">
              V
            </span>
            <span className="text-[12px] text-veil-text-secondary">v0.1.0 — 72 components</span>
            <span className="h-3 w-px bg-veil-border-strong" />
            <span className="text-[12px] text-veil-accent">MIT</span>
          </div>

          <h1
            className="veil-gradient-text mt-7 text-6xl font-bold tracking-tight sm:text-8xl animate-veil-fade-up"
            style={{ animationDelay: '80ms' }}
          >
            veil<span className="text-veil-accent">.</span>ui
          </h1>

          <p
            className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-veil-text-secondary animate-veil-fade-up"
            style={{ animationDelay: '160ms' }}
          >
            A React component library with{' '}
            <span className="text-veil-text-primary">zero runtime styling</span> — every internal
            slot restylable, every token yours. Drag the controls below and watch the whole page
            follow.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center justify-center gap-3 animate-veil-fade-up"
            style={{ animationDelay: '240ms' }}
          >
            <Button size="lg" onClick={onExplore} className="group relative overflow-hidden">
              <span className="relative z-10">Browse components</span>
              <span className="absolute inset-0 -z-0 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-veil-sweep" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => window.open('https://github.com/your-org/veil-ui', '_blank', 'noopener')}
            >
              <svg viewBox="0 0 15 15" className="mr-2 h-4 w-4" fill="currentColor">
                <path d="M7.5.25a7.25 7.25 0 0 0-2.29 14.13c.36.07.5-.16.5-.35v-1.24c-2.02.44-2.45-.97-2.45-.97-.33-.84-.81-1.06-.81-1.06-.66-.45.05-.44.05-.44.73.05 1.11.75 1.11.75.65 1.11 1.7.79 2.12.6.06-.47.25-.79.46-.97-1.61-.18-3.3-.8-3.3-3.58 0-.79.28-1.44.75-1.94-.08-.18-.33-.91.07-1.89 0 0 .6-.2 1.99.74a6.9 6.9 0 0 1 3.62 0c1.38-.94 1.99-.74 1.99-.74.4.98.15 1.71.07 1.89.47.5.75 1.15.75 1.94 0 2.79-1.7 3.4-3.31 3.58.26.22.49.66.49 1.34v1.98c0 .19.13.42.5.35A7.25 7.25 0 0 0 7.5.25Z" />
              </svg>
              GitHub
            </Button>
            <span className="hidden items-center gap-1.5 text-[12px] text-veil-text-muted sm:flex">
              <Kbd size="sm">⌘</Kbd>
              <Kbd size="sm">K</Kbd>
              to search
            </span>
          </div>

          {/* the star of the page */}
          <div
            className="mx-auto mt-14 max-w-4xl text-left animate-veil-scale-in"
            style={{ animationDelay: '320ms' }}
          >
            <ThemeStudio />
          </div>
        </div>
      </section>

      {/* ══════════ stats ══════════ */}
      <section className="relative border-y border-veil-border-subtle bg-veil-surface/20">
        <div className="veil-reveal mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-10 px-6 py-16 sm:grid-cols-4">
          <Stat value={72} label="Components" />
          <Stat value={0} label="CSS-in-JS" />
          <Stat value={71} suffix="KB" label="Gzipped, all 72" />
          <Stat value={100} suffix="%" label="TypeScript" />
        </div>
      </section>

      {/* ══════════ live bento ══════════ */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHead
          index="01"
          label="Live"
          note="click any card"
          title={
            <>
              Real components,{' '}
              <span className="text-veil-text-muted">right here.</span>
            </>
          }
        >
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-veil-text-muted">
            Everything below is the real library, running on this page. Drag it, toggle it,
            then click through to the docs.
          </p>
        </SectionHead>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <BentoCard title="Button" onClick={() => onNavigate('button')} span="lg:col-span-2">
            <div className="flex flex-wrap gap-2">
              <Button size="sm">Default</Button>
              <Button size="sm" variant="outline">Outline</Button>
              <Button size="sm" variant="ghost">Ghost</Button>
              <Button size="sm" variant="destructive">Destructive</Button>
            </div>
          </BentoCard>

          <BentoCard title="Switch" onClick={() => onNavigate('switch')}>
            <div className="flex w-full flex-col gap-2.5">
              <Switch defaultChecked label="Notifications" />
              <Switch label="Analytics" />
            </div>
          </BentoCard>

          <BentoCard title="Rating" onClick={() => onNavigate('rating')}>
            <Rating defaultValue={4} />
          </BentoCard>

          <BentoCard title="Progress" onClick={() => onNavigate('progress')} span="lg:col-span-2">
            <div className="w-full space-y-3">
              <Progress value={progress} />
              <div className="flex items-center justify-between text-[12px] text-veil-text-muted">
                <span>Deploying…</span>
                <span className="tabular-nums">{progress}%</span>
              </div>
            </div>
          </BentoCard>

          <BentoCard title="CircularProgress" onClick={() => onNavigate('circular-progress')}>
            <div className="mx-auto"><CircularProgress value={progress} size={64} strokeWidth={5} /></div>
          </BentoCard>

          <BentoCard title="AvatarGroup" onClick={() => onNavigate('avatar-group')}>
            <AvatarGroup limit={3}>
              <Avatar name="Ada Lovelace" />
              <Avatar name="Grace Hopper" />
              <Avatar name="Alan Turing" />
              <Avatar name="Katherine Johnson" />
            </AvatarGroup>
          </BentoCard>

          <BentoCard title="Tabs" onClick={() => onNavigate('tabs')} span="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <p className="text-[13px] text-veil-text-muted">Composable, accessible tab panels.</p>
              </TabsContent>
              <TabsContent value="activity">
                <p className="text-[13px] text-veil-text-muted">Keyboard navigable out of the box.</p>
              </TabsContent>
            </Tabs>
          </BentoCard>

          <BentoCard title="Alert" onClick={() => onNavigate('alert')} span="lg:col-span-2">
            <Alert variant="success" className="w-full">
              <AlertTitle>Deployed</AlertTitle>
              <AlertDescription>Your changes are live on production.</AlertDescription>
            </Alert>
          </BentoCard>

          <BentoCard title="Slider" onClick={() => onNavigate('slider')}>
            <div className="w-full"><Slider defaultValue={55} /></div>
          </BentoCard>

          <BentoCard title="Badge" onClick={() => onNavigate('badge')}>
            <div className="flex flex-wrap gap-1.5">
              <Badge>New</Badge>
              <Badge variant="success">Stable</Badge>
              <Badge variant="warning">Beta</Badge>
            </div>
          </BentoCard>

          <BentoCard title="Toggle & Spinner" onClick={() => onNavigate('toggle')}>
            <div className="flex items-center gap-3">
              <Toggle defaultPressed>Bold</Toggle>
              <Spinner size="sm" />
            </div>
          </BentoCard>
        </div>
      </section>

      {/* ══════════ features ══════════ */}
      <section className="relative border-t border-veil-border-subtle">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <SectionHead
            index="02"
            label="Principles"
            note="six of them"
            title={
              <>
                Built to be <span className="text-veil-accent">customised.</span>
              </>
            }
          >
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-veil-text-muted">
              Not just themed — restyled, down to any internal element.
            </p>
          </SectionHead>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Feature
              index="01"
              icon={icons.bolt}
              title="Zero runtime styling"
              desc="No CSS-in-JS engine, no style injection at render. Static Tailwind classes, tree-shakeable per component — the whole reason the bundle stays small."
              span="lg:col-span-2"
              wide
            />
            <Feature
              index="02"
              icon={icons.layers}
              title="Style every slot"
              desc="A typed classNames map on 61 of 72 components, and data-slot attributes on 69. Restyle internals without forking."
            />
            <Feature
              index="03"
              icon={icons.palette}
              title="Any colour format"
              desc="Tokens accept hex, rgb, hsl, oklch or named colours — and opacity modifiers keep working on all of them."
            />
            <Feature
              index="04"
              icon={icons.moon}
              title="Dark-first, light ready"
              desc="Midnight Iris by default. Flip data-theme='light' and the neutrals invert while your accent carries across."
            />
            <Feature
              index="05"
              icon={icons.shield}
              title="Typed end to end"
              desc="Every prop, variant and slot union is exported. Prop tables in these docs are generated from the real interfaces."
            />
            <Feature
              index="06"
              icon={icons.keyboard}
              title="Accessible by default"
              desc="Real focus management, aria wiring, keyboard navigation and prefers-reduced-motion support throughout — not bolted on afterwards."
              span="lg:col-span-3"
              wide
            />
          </div>
        </div>
      </section>

      {/* ══════════ marquee ══════════ */}
      <section className="border-y border-veil-border-subtle bg-veil-surface/20 py-10">
        <div className="veil-marquee-mask overflow-hidden">
          <div className="flex w-max animate-veil-marquee gap-2.5">
            {[...names, ...names].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap rounded-veil border border-veil-border-subtle bg-veil-surface px-3 py-1.5 text-[12px] text-veil-text-muted"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ closing CTA ══════════ */}
      <section className="relative overflow-hidden px-6 py-32 text-center">
        <div className="veil-grid" aria-hidden="true" />
        <div className="veil-reveal relative">
          <h2 className="text-[44px] font-black leading-[0.95] tracking-tighter text-veil-text-primary sm:text-[68px]">
            Start building.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-veil-text-muted">
            72 components, one install, and a token system that bends to your brand.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4">
            <code className="rounded-veil border border-veil-border bg-veil-surface px-4 py-2.5 font-mono text-[13px] text-veil-text-secondary">
              npm install veil-ui
            </code>
            <Button size="lg" onClick={onExplore}>Explore all components</Button>
          </div>
        </div>
      </section>

      {/* ══════════ creator poster ══════════ */}
      <section className="relative overflow-hidden border-t border-veil-border-subtle">
        <div className="veil-aurora opacity-60" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className="veil-grid" aria-hidden="true" />

        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-24 sm:pb-20 sm:pt-32">
          {/* masthead rule */}
          <div className="veil-reveal mb-14 flex items-center gap-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-veil-accent">
              Creator
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-veil-accent/50 to-transparent" />
            <span className="font-mono text-[11px] tracking-wider text-veil-text-muted">v0.1.0</span>
          </div>

          <div className="grid items-center gap-12 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-16">
            {/* ── portrait ── */}
            <div className="veil-reveal relative mx-auto w-full max-w-[340px]">
              <span
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-veil-accent/45 via-veil-accent-secondary/25 to-transparent blur-3xl"
              />
              {/* offset accent plate behind the photo */}
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-veil-lg border border-veil-accent/40"
              />
              <img
                src="./creator.jpg"
                alt="Sounak Das"
                width={800}
                height={800}
                loading="lazy"
                className="relative aspect-square w-full rounded-veil-lg border border-veil-border object-cover shadow-veil-overlay"
              />
            </div>

            {/* ── quote + name ── */}
            <div>
              <blockquote className="veil-reveal relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2 -top-12 select-none font-serif text-[10rem] leading-none text-veil-accent/15 sm:-left-6 sm:text-[14rem]"
                >
                  &ldquo;
                </span>
                <p className="relative font-serif text-[26px] font-medium italic leading-[1.28] tracking-tight text-veil-text-primary sm:text-[34px] lg:text-[40px]">
                  Great interfaces don&rsquo;t announce themselves.
                  <br className="hidden sm:block" />{' '}
                  <span className="veil-gradient-text">They get out of the way.</span>
                </p>
              </blockquote>

              <div className="veil-reveal mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
                <span className="h-px w-10 bg-veil-accent" />
                <div>
                  <p className="text-[22px] font-bold uppercase tracking-tight text-veil-text-primary sm:text-[26px]">
                    Sounak Das
                  </p>
                  <p className="mt-0.5 text-[13px] uppercase tracking-[0.18em] text-veil-text-muted">
                    Designer &amp; Engineer
                  </p>
                </div>
              </div>

              <div className="veil-reveal mt-8 flex flex-wrap gap-2.5">
                <a
                  href="https://github.com/LittleBoy9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="veil-glow-border inline-flex items-center gap-2 rounded-veil border border-veil-border bg-veil-surface/50 px-4 py-2 text-[13px] font-medium text-veil-text-secondary backdrop-blur-sm transition-all duration-veil-base hover:-translate-y-0.5 hover:border-veil-border-strong hover:text-veil-text-primary"
                >
                  <svg viewBox="0 0 15 15" className="h-4 w-4" fill="currentColor">
                    <path d="M7.5.25a7.25 7.25 0 0 0-2.29 14.13c.36.07.5-.16.5-.35v-1.24c-2.02.44-2.45-.97-2.45-.97-.33-.84-.81-1.06-.81-1.06-.66-.45.05-.44.05-.44.73.05 1.11.75 1.11.75.65 1.11 1.7.79 2.12.6.06-.47.25-.79.46-.97-1.61-.18-3.3-.8-3.3-3.58 0-.79.28-1.44.75-1.94-.08-.18-.33-.91.07-1.89 0 0 .6-.2 1.99.74a6.9 6.9 0 0 1 3.62 0c1.38-.94 1.99-.74 1.99-.74.4.98.15 1.71.07 1.89.47.5.75 1.15.75 1.94 0 2.79-1.7 3.4-3.31 3.58.26.22.49.66.49 1.34v1.98c0 .19.13.42.5.35A7.25 7.25 0 0 0 7.5.25Z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/sounakdas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="veil-glow-border inline-flex items-center gap-2 rounded-veil border border-veil-border bg-veil-surface/50 px-4 py-2 text-[13px] font-medium text-veil-text-secondary backdrop-blur-sm transition-all duration-veil-base hover:-translate-y-0.5 hover:border-veil-border-strong hover:text-veil-text-primary"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2.4 21.5h5.16V9.75H2.4V21.5Zm7.4-11.75h4.95v1.6h.07c.69-1.24 2.38-2.05 4.1-2.05 4.38 0 5.19 2.68 5.19 6.17v6.03h-5.15v-5.34c0-1.28-.02-2.92-1.86-2.92-1.86 0-2.15 1.39-2.15 2.83v5.43H9.8V9.75Z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* ── oversized wordmark ── */}
          <div className="veil-reveal mt-20 border-t border-veil-border-subtle pt-8">
            <p
              aria-hidden="true"
              className="select-none text-center text-[13vw] font-black uppercase leading-[0.85] tracking-tighter lg:text-[11rem]"
            >
              <span className="veil-gradient-text">veil</span>
              <span className="text-veil-accent">.</span>
              <span className="veil-gradient-text">ui</span>
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-veil-text-muted">
              <span>72 Components</span>
              <span className="text-veil-accent/60">/</span>
              <span>Zero Runtime CSS</span>
              <span className="text-veil-accent/60">/</span>
              <span>MIT</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-veil-border-subtle py-8 text-center text-[12px] text-veil-text-muted">
        veil-ui — MIT Licensed — Built with React, TypeScript &amp; Tailwind CSS
      </footer>
    </div>
  );
}
