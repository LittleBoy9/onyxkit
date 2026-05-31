import { useEffect, useRef, useState } from 'react';
import {
  Button, Input,
  Badge as BadgeComp, Tabs, TabsList, TabsTrigger,
} from 'veil-ui';

function AnimatedGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = canvas.width = canvas.offsetWidth * 2;
    let h = canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    const cols = 30;
    const rows = 20;
    const cellW = w / 2 / cols;
    const cellH = h / 2 / rows;
    let time = 0;

    const animate = () => {
      time += 0.008;
      ctx.clearRect(0, 0, w / 2, h / 2);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * cellW + cellW / 2;
          const y = j * cellH + cellH / 2;
          const dist = Math.sqrt((i - cols / 2) ** 2 + (j - rows / 2) ** 2);
          const wave = Math.sin(dist * 0.4 - time * 3) * 0.5 + 0.5;
          const size = wave * 1.5;
          const alpha = wave * 0.15;

          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212, 163, 115, ${alpha})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(animate);
    };

    const raf = requestAnimationFrame(animate);
    const handleResize = () => {
      w = canvas.width = canvas.offsetWidth * 2;
      h = canvas.height = canvas.offsetHeight * 2;
      ctx.scale(2, 2);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}

function ComponentShowcase() {
  const [activeTab, setActiveTab] = useState('buttons');

  return (
    <div className="relative rounded-veil-lg border border-veil-border bg-veil-surface/40 backdrop-blur-sm p-6 space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="buttons">Buttons</TabsTrigger>
          <TabsTrigger value="inputs">Inputs</TabsTrigger>
          <TabsTrigger value="badges">Badges</TabsTrigger>
        </TabsList>
      </Tabs>

      {activeTab === 'buttons' && (
        <div className="flex flex-wrap gap-3 pt-2">
          <Button>Default</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
        </div>
      )}
      {activeTab === 'inputs' && (
        <div className="space-y-3 pt-2 max-w-sm">
          <Input placeholder="Email address" />
          <Input placeholder="Password" type="password" error />
        </div>
      )}
      {activeTab === 'badges' && (
        <div className="flex flex-wrap gap-2 pt-2">
          <BadgeComp>Default</BadgeComp>
          <BadgeComp variant="secondary">Secondary</BadgeComp>
          <BadgeComp variant="success">Success</BadgeComp>
          <BadgeComp variant="warning">Warning</BadgeComp>
          <BadgeComp variant="destructive">Destructive</BadgeComp>
        </div>
      )}
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-3xl font-bold text-veil-text-primary">{value}</p>
      <p className="text-xs text-veil-text-muted uppercase tracking-wider mt-1">{label}</p>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-veil-lg border border-veil-border-subtle bg-veil-surface/30 p-5 hover:bg-veil-surface/50 transition-colors">
      <div className="h-8 w-8 rounded-veil bg-veil-accent/10 flex items-center justify-center text-veil-accent mb-3">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-veil-text-primary mb-1">{title}</h3>
      <p className="text-xs text-veil-text-muted leading-relaxed">{desc}</p>
    </div>
  );
}

export function LandingPage({ onExplore }: { onExplore: () => void }) {
  useEffect(() => {
    document.title = 'veil-ui — Zero-Runtime React UI Kit';
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 overflow-hidden">
        <AnimatedGrid />

        <div className="relative z-10 text-center max-w-2xl mx-auto space-y-8">
          {/* Logo */}
          <div className="inline-flex items-center gap-2 rounded-full border border-veil-border bg-veil-surface/60 px-3 py-1.5 backdrop-blur-sm">
            <div className="h-5 w-5 rounded-veil bg-veil-accent flex items-center justify-center">
              <span className="text-veil-accent-ink font-bold text-[10px]">V</span>
            </div>
            <span className="text-xs text-veil-text-muted">v0.1.0 — 70 components</span>
          </div>

          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-veil-text-primary">
              veil<span className="text-veil-accent">.</span>ui
            </h1>
            <p className="text-lg sm:text-xl text-veil-text-muted leading-relaxed max-w-lg mx-auto">
              A lightweight React UI component library built on Tailwind CSS.
              Zero runtime overhead. Dark-first. Intentionally designed.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" onClick={onExplore}>
              Browse Components
            </Button>
            <Button size="lg" variant="outline" onClick={() => window.open('https://github.com', '_blank')}>
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4 mr-2">
                <path d="M7.49933 0.25C3.49635 0.25 0.25 3.49593 0.25 7.50024C0.25 10.703 2.32715 13.4206 5.2081 14.3797C5.57084 14.446 5.70302 14.2222 5.70302 14.0299C5.70302 13.8576 5.69679 13.4019 5.69323 12.797C3.67661 13.235 3.25112 11.825 3.25112 11.825C2.92132 10.9874 2.44599 10.7644 2.44599 10.7644C1.78773 10.3149 2.49584 10.3238 2.49584 10.3238C3.22353 10.375 3.60629 11.0711 3.60629 11.0711C4.25298 12.1788 5.30335 11.8581 5.71638 11.6732C5.78225 11.205 5.96962 10.8854 6.17658 10.7043C4.56675 10.5209 2.87415 9.89918 2.87415 7.12104C2.87415 6.32925 3.15677 5.68257 3.67816 5.17586C3.59237 4.99241 3.34885 4.26963 3.71871 3.25259C3.71871 3.25259 4.32642 3.05441 5.685 4.00879C6.26327 3.84599 6.8838 3.76435 7.50024 3.76138C8.11618 3.76435 8.7361 3.84599 9.31537 4.00879C10.6725 3.05441 11.2792 3.25259 11.2792 3.25259C11.6496 4.26963 11.4066 4.99241 11.3208 5.17586C11.8427 5.68257 12.1243 6.32925 12.1243 7.12104C12.1243 9.90632 10.4292 10.5194 8.81452 10.6993C9.07627 10.9254 9.31107 11.3702 9.31107 12.0534C9.31107 13.0112 9.30334 13.7867 9.30334 14.0299C9.30334 14.2232 9.43363 14.449 9.80116 14.3787C12.6777 13.4179 14.7505 10.7025 14.7505 7.50024C14.7505 3.49593 11.5046 0.25 7.49933 0.25Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
              GitHub
            </Button>
          </div>

          {/* Live Preview */}
          <div className="pt-4">
            <ComponentShowcase />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-veil-border-subtle bg-veil-surface/20">
        <div className="max-w-3xl mx-auto px-6 py-12 flex items-center justify-around">
          <StatCard value="70" label="Components" />
          <StatCard value="0" label="Runtime deps" />
          <StatCard value="3" label="KB overhead" />
          <StatCard value="100%" label="TypeScript" />
        </div>
      </section>

      {/* Features */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-veil-text-primary mb-2">Why veil-ui?</h2>
          <p className="text-sm text-veil-text-muted">Built for developers who value simplicity and performance.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FeatureCard
            icon={
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
                <path d="M7.5 0.875C3.84119 0.875 0.875 3.84119 0.875 7.5C0.875 11.1588 3.84119 14.125 7.5 14.125C11.1588 14.125 14.125 11.1588 14.125 7.5C14.125 3.84119 11.1588 0.875 7.5 0.875ZM7.5 1.875C10.6066 1.875 13.125 4.3934 13.125 7.5C13.125 10.6066 10.6066 13.125 7.5 13.125C4.3934 13.125 1.875 10.6066 1.875 7.5C1.875 4.3934 4.3934 1.875 7.5 1.875ZM8 4.5C8 4.77614 7.77614 5 7.5 5C7.22386 5 7 4.77614 7 4.5C7 4.22386 7.22386 4 7.5 4C7.77614 4 8 4.22386 8 4.5ZM7.5 6.5C7.77614 6.5 8 6.72386 8 7V10C8 10.2761 7.77614 10.5 7.5 10.5C7.22386 10.5 7 10.2761 7 10V7C7 6.72386 7.22386 6.5 7.5 6.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
            }
            title="Zero Runtime Overhead"
            desc="No CSS-in-JS engines. No runtime style injection. Just composed Tailwind class strings."
          />
          <FeatureCard
            icon={
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
                <path d="M7.5 0.875C3.84119 0.875 0.875 3.84119 0.875 7.5C0.875 11.1588 3.84119 14.125 7.5 14.125C11.1588 14.125 14.125 11.1588 14.125 7.5C14.125 3.84119 11.1588 0.875 7.5 0.875ZM7.5 1.875C10.6066 1.875 13.125 4.3934 13.125 7.5C13.125 10.6066 10.6066 13.125 7.5 13.125C4.3934 13.125 1.875 10.6066 1.875 7.5C1.875 4.3934 4.3934 1.875 7.5 1.875ZM4.5 7C4.5 6.72386 4.72386 6.5 5 6.5H10C10.2761 6.5 10.5 6.72386 10.5 7C10.5 7.27614 10.2761 7.5 10 7.5H5C4.72386 7.5 4.5 7.27614 4.5 7Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
            }
            title="Midnight Ink Design"
            desc="Dark-first editorial aesthetic. Ink blacks, zinc surfaces, warm amber accents."
          />
          <FeatureCard
            icon={
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
                <path d="M7.5 0.875C3.84119 0.875 0.875 3.84119 0.875 7.5C0.875 11.1588 3.84119 14.125 7.5 14.125C11.1588 14.125 14.125 11.1588 14.125 7.5C14.125 3.84119 11.1588 0.875 7.5 0.875ZM7.5 1.875C10.6066 1.875 13.125 4.3934 13.125 7.5C13.125 10.6066 10.6066 13.125 7.5 13.125C4.3934 13.125 1.875 10.6066 1.875 7.5C1.875 4.3934 4.3934 1.875 7.5 1.875ZM4.5 7.5C4.5 7.22386 4.72386 7 5 7H10C10.2761 7 10.5 7.22386 10.5 7.5C10.5 7.77614 10.2761 8 10 8H5C4.72386 8 4.5 7.77614 4.5 7.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
            }
            title="Plain Object Variants"
            desc="No CVA. No class-variance-authority. Just base styles + variant maps merged with cn()."
          />
          <FeatureCard
            icon={
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
                <path d="M4.5 0.875C4.01675 0.875 3.625 1.26675 3.625 1.75V3.625H1.75C1.26675 3.625 0.875 4.01675 0.875 4.5V6.375C0.875 6.85825 1.26675 7.25 1.75 7.25H3.625V9.125H1.75C1.26675 9.125 0.875 9.51675 0.875 10V11.875C0.875 12.3582 1.26675 12.75 1.75 12.75H3.625V13.625C3.625 14.1082 4.01675 14.5 4.5 14.5H6.375C6.85825 14.5 7.25 14.1082 7.25 13.625V12.75H9.125V13.625C9.125 14.1082 9.51675 14.5 10 14.5H11.875C12.3582 14.5 12.75 14.1082 12.75 13.625V12.75H13.625C14.1082 12.75 14.5 12.3582 14.5 11.875V10C14.5 9.51675 14.1082 9.125 13.625 9.125H12.75V7.25H13.625C14.1082 7.25 14.5 6.85825 14.5 6.375V4.5C14.5 4.01675 14.1082 3.625 13.625 3.625H12.75V1.75C12.75 1.26675 12.3582 0.875 11.875 0.875H10C9.51675 0.875 9.125 1.26675 9.125 1.75V3.625H7.25V1.75C7.25 1.26675 6.85825 0.875 6.375 0.875H4.5ZM4.5 1.875H6.375V3.625H4.5V1.875ZM4.5 4.625H6.375V6.375H4.5V4.625ZM4.5 7.375H6.375V9.125H4.5V7.375ZM4.5 10.125H6.375V11.875H4.5V10.125ZM4.5 12.875H6.375V13.625H4.5V12.875ZM7.25 4.625H9.125V6.375H7.25V4.625ZM7.25 7.375H9.125V9.125H7.25V7.375ZM7.25 10.125H9.125V11.875H7.25V10.125ZM7.25 12.875H9.125V13.625H7.25V12.875ZM10 1.875H11.875V3.625H10V1.875ZM10 4.625H11.875V6.375H10V4.625ZM10 7.375H11.875V9.125H10V7.375ZM10 10.125H11.875V11.875H10V10.125ZM10 12.875H11.875V13.625H10V12.875ZM12.75 4.625H13.625V6.375H12.75V4.625ZM12.75 7.375H13.625V9.125H12.75V7.375ZM12.75 10.125H13.625V11.875H12.75V10.125Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
            }
            title="Full TypeScript"
            desc="Every component is typed. Every prop is documented. No any types. No surprises."
          />
        </div>
      </section>

      {/* Component Grid Preview */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-veil-text-primary mb-2">70 Components</h2>
          <p className="text-sm text-veil-text-muted">From buttons to data tables. All following the same design language.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {['Button', 'Card', 'Input', 'Badge', 'Dialog', 'Tabs', 'Table', 'Toast', 'Sheet', 'Select', 'Slider', 'Avatar', 'Alert', 'Progress', 'Menu', 'Tooltip'].map((name) => (
            <div
              key={name}
              className="rounded-veil border border-veil-border-subtle bg-veil-surface/20 px-3 py-2.5 text-xs text-veil-text-muted hover:text-veil-text-primary hover:border-veil-border-strong transition-colors cursor-default"
            >
              {name}
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button size="lg" onClick={onExplore}>
            Explore All Components
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-veil-border-subtle py-8 text-center">
        <p className="text-xs text-veil-text-placeholder">
          veil-ui — MIT Licensed — Built with React, TypeScript & Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
