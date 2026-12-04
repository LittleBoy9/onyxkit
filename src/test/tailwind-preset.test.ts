// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import type { Config } from 'tailwindcss';

/**
 * Guards the consumer setup. Before the preset shipped, a project following the
 * README got zero onyx-* utilities: Tailwind found the class names in onyxkit's
 * files but had no theme value for them, so every component rendered unstyled.
 */

const require = createRequire(import.meta.url);
const preset = require('../../tailwind-preset.cjs') as Config;

async function compile(classes: string): Promise<string> {
  const config: Config = {
    presets: [preset],
    content: [{ raw: `<div class="${classes}"></div>`, extension: 'html' }],
    corePlugins: { preflight: false },
  };
  const result = await postcss([tailwindcss(config)]).process('@tailwind utilities;', {
    from: undefined,
  });
  return result.css;
}

describe('tailwind preset', () => {
  it('generates the token utilities the components use', async () => {
    const css = await compile(
      [
        'bg-onyx-surface',
        'text-onyx-text-primary',
        'border-onyx-border',
        'bg-onyx-accent/10',
        'ring-onyx-accent/70',
        'ring-offset-onyx-ink',
        'rounded-onyx',
        'rounded-onyx-lg',
        'shadow-onyx-overlay',
        'duration-onyx-fast',
        'opacity-onyx-disabled',
      ].join(' '),
    );

    for (const selector of [
      '.bg-onyx-surface',
      '.text-onyx-text-primary',
      '.border-onyx-border',
      '.bg-onyx-accent\\/10',
      '.ring-onyx-accent\\/70',
      '.ring-offset-onyx-ink',
      '.rounded-onyx',
      '.rounded-onyx-lg',
      '.shadow-onyx-overlay',
      '.duration-onyx-fast',
      '.opacity-onyx-disabled',
    ]) {
      expect(css).toContain(`${selector} {`);
    }
  });

  it('reads colours through color-mix so opacity modifiers work', async () => {
    const css = await compile('bg-onyx-accent/10');
    expect(css).toContain(
      'background-color: color-mix(in srgb, var(--onyx-accent) calc(0.1 * 100%), transparent)',
    );
  });

  it('only references tokens defined in the shipped stylesheet', () => {
    const variables = readFileSync(
      fileURLToPath(new URL('../styles/variables.css', import.meta.url)),
      'utf8',
    );
    const used = new Set(JSON.stringify(preset.theme).match(/--onyx-[a-z0-9-]+/g));

    expect(used.size).toBeGreaterThan(0);
    for (const token of used) {
      expect(variables).toContain(`${token}:`);
    }
  });
});
