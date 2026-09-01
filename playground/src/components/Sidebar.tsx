import { useState } from 'react';
import { registry, categories } from '../data/registry';

const componentCount = registry.filter((c) => !c.virtual).length;

interface SidebarProps {
  activeId: string;
  onSelect: (id: string) => void;
  onLogoClick?: () => void;
}

export function Sidebar({ activeId, onSelect, onLogoClick }: SidebarProps) {
  const [search, setSearch] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = search
    ? registry.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
    : registry;

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg border border-onyx-border bg-onyx-surface text-onyx-text-secondary shadow-sm"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
          {mobileOpen ? (
            <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          ) : (
            <path d="M1.5 3C1.22386 3 1 3.22386 1 3.5C1 3.77614 1.22386 4 1.5 4H13.5C13.7761 4 14 3.77614 14 3.5C14 3.22386 13.7761 3 13.5 3H1.5ZM1 7.5C1 7.22386 1.22386 7 1.5 7H13.5C13.7761 7 14 7.22386 14 7.5C14 7.77614 13.7761 8 13.5 8H1.5C1.22386 8 1 7.77614 1 7.5ZM1 11.5C1 11.2239 1.22386 11 1.5 11H13.5C13.7761 11 14 11.2239 14 11.5C14 11.7761 13.7761 12 13.5 12H1.5C1.22386 12 1 11.7761 1 11.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
          )}
        </svg>
      </button>

      <aside
        className={`
          fixed top-0 left-0 z-40 h-screen w-[260px] border-r border-onyx-border-subtle bg-onyx-ink
          transform transition-transform duration-200 lg:translate-x-0
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <button
            onClick={onLogoClick}
            className="flex w-full items-center gap-2.5 px-5 py-4 text-left hover:bg-white/[0.02] transition-colors"
          >
            <div className="h-8 w-8 rounded-lg bg-onyx-accent flex items-center justify-center shadow-sm shadow-onyx-accent/20">
              <span className="text-onyx-accent-ink font-bold text-sm">O</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-onyx-text-primary tracking-tight leading-tight">
                onyx<span className="text-onyx-accent">kit</span>
              </span>
              <span className="text-[10px] text-onyx-text-muted leading-tight">React UI Components</span>
            </div>
          </button>

          {/* Search */}
          <div className="px-4 pb-2">
            <div className="relative">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-onyx-text-muted">
                <path d="M10 6.5C10 8.433 8.433 10 6.5 10C4.567 10 3 8.433 3 6.5C3 4.567 4.567 3 6.5 3C8.433 3 10 4.567 10 6.5ZM9.30884 10.0159C8.53901 10.6318 7.56251 11 6.5 11C4.01472 11 2 8.98528 2 6.5C2 4.01472 4.01472 2 6.5 2C8.98528 2 11 4.01472 11 6.5C11 7.56251 10.6318 8.53901 10.0159 9.30884L12.8536 12.1464C13.0488 12.3417 13.0488 12.6583 12.8536 12.8536C12.6583 13.0488 12.3417 13.0488 12.1464 12.8536L9.30884 10.0159Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-onyx-border-subtle bg-onyx-surface/40 py-2 pl-9 pr-3 text-[13px] text-onyx-text-primary placeholder:text-onyx-text-placeholder outline-none focus:border-onyx-accent/30 focus:ring-1 focus:ring-onyx-accent/20 transition-all"
              />
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 hidden lg:inline-flex h-5 items-center rounded border border-onyx-border-subtle bg-onyx-surface px-1.5 text-[10px] font-mono text-onyx-text-muted">
                ⌘K
              </kbd>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 overflow-y-auto px-3 pb-4">
            {categories.map((cat) => {
              const items = filtered.filter((c) => c.category === cat.id);
              if (items.length === 0) return null;
              return (
                <div key={cat.id} className="mb-5">
                  <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-onyx-text-muted">
                    {cat.label}
                  </p>
                  <div className="space-y-px">
                    {items.map((item) => {
                      const isActive = activeId === item.id;
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelect(item.id);
                            setMobileOpen(false);
                          }}
                          className={`
                            group flex items-center gap-2 rounded-md px-3 py-[6px] text-[13px] transition-all
                            ${isActive
                              ? 'bg-onyx-accent/10 text-onyx-accent font-medium'
                              : 'text-onyx-text-secondary hover:bg-white/[0.03] hover:text-onyx-text-primary'
                            }
                          `}
                        >
                          <span className={`
                            h-1 w-1 rounded-full transition-all
                            ${isActive ? 'bg-onyx-accent scale-100' : 'bg-onyx-text-muted/30 scale-75 group-hover:scale-100 group-hover:bg-onyx-text-muted/50'}
                          `} />
                          {item.name}
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="border-t border-onyx-border-subtle px-5 py-3 flex items-center justify-between">
            {/* Derived, not written down — the hardcoded count had drifted. */}
            <p className="text-[11px] text-onyx-text-muted">{componentCount} components</p>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-onyx-surface text-onyx-text-muted border border-onyx-border-subtle">v{__ONYX_VERSION__}</span>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
