'use client';

import { useState, useEffect } from 'react';

type Theme = 'dark' | 'light';

function getStoredTheme(): Theme | null {
  try {
    return localStorage.getItem('veil-theme') as Theme | null;
  } catch {
    return null;
  }
}

function getInitialTheme(): Theme {
  // index.html stamps data-theme before paint, so the DOM is the source of
  // truth once it exists; fall back to storage, then dark-first.
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme') as Theme | null;
    if (attr === 'dark' || attr === 'light') return attr;
  }
  return getStoredTheme() || 'dark';
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('veil-theme', theme);
  } catch {
    // ignore
  }
}

export function ThemeToggle({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // the first client render must match the server/pre-paint markup, so the
    // real toggle only appears once mounted.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- deliberate:
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
  };

  // Prevent hydration mismatch — render nothing until mounted
  if (!mounted) {
    return (
      <button
        className={`h-9 w-9 inline-flex items-center justify-center rounded-lg border border-veil-border bg-veil-surface text-veil-text-muted ${className}`}
        aria-label="Toggle theme"
      >
        <div className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      onClick={toggle}
      className={`h-9 w-9 inline-flex items-center justify-center rounded-lg border border-veil-border bg-veil-surface text-veil-text-muted hover:text-veil-text-primary hover:bg-veil-surface-elevated transition-colors ${className}`}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {theme === 'dark' ? (
        /* Sun — clicking switches to light */
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12 2.6v2.2M12 19.2v2.2M4.22 4.22l1.56 1.56M18.22 18.22l1.56 1.56M2.6 12h2.2M19.2 12h2.2M4.22 19.78l1.56-1.56M18.22 5.78l1.56-1.56"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        /* Moon — clicking switches to dark */
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M20.5 14.3A8.6 8.6 0 0 1 9.7 3.5a8.6 8.6 0 1 0 10.8 10.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}
