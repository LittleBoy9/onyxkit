import { describe, it, expect } from 'vitest';
import { matchSuggestions, toSuggestion } from './matchSuggestions';

const LIST = ['Carousel', 'Card', 'Calendar', 'Checkbox', 'Combobox', 'Command'];
const labels = (q: string, opts = {}) =>
  matchSuggestions(q, LIST, opts).map((m) => m.suggestion.value);

describe('matchSuggestions', () => {
  it('returns everything for an empty query', () => {
    expect(labels('')).toEqual(LIST);
    expect(labels('   ')).toEqual(LIST);
  });

  it('honours the limit', () => {
    expect(labels('', { limit: 2 })).toHaveLength(2);
    expect(labels('c', { limit: 3 })).toHaveLength(3);
  });

  it('ranks an exact match first', () => {
    expect(labels('card')[0]).toBe('Card');
  });

  it('ranks a prefix above a substring, and a substring above a subsequence', () => {
    const ranked = matchSuggestions('car', ['Sidecar', 'Carousel', 'Cellar Door'], {});
    expect(ranked.map((m) => m.suggestion.value)).toEqual(['Carousel', 'Sidecar', 'Cellar Door']);
  });

  it('prefers the shorter label when both are prefixes', () => {
    expect(labels('ca')[0]).toBe('Card');
  });

  it('matches a subsequence in fuzzy mode', () => {
    expect(labels('crsl')).toContain('Carousel');
    expect(labels('cmd')).toContain('Command');
  });

  it('exact mode accepts only a full match', () => {
    expect(labels('card', { mode: 'exact' })).toEqual(['Card']);
    expect(labels('car', { mode: 'exact' })).toEqual([]);
  });

  it('startsWith mode rejects a mid-string hit', () => {
    // both start with 'car'; the shorter label wins the tie
    expect(labels('car', { mode: 'startsWith' })).toEqual(['Card', 'Carousel']);
    expect(matchSuggestions('car', ['Sidecar'], { mode: 'startsWith' })).toEqual([]);
  });

  it('contains mode takes a substring but not a subsequence', () => {
    expect(matchSuggestions('car', ['Sidecar'], { mode: 'contains' })).toHaveLength(1);
    expect(matchSuggestions('crsl', ['Carousel'], { mode: 'contains' })).toEqual([]);
  });

  it('is case-insensitive by default and strict when asked', () => {
    expect(labels('CARD')).toContain('Card');
    expect(matchSuggestions('card', LIST, { caseSensitive: true })).toEqual([]);
    expect(matchSuggestions('Card', LIST, { caseSensitive: true })[0].suggestion.value).toBe('Card');
  });

  it('reports the matched indices so they can be highlighted', () => {
    const [hit] = matchSuggestions('cr', ['Carousel'], {});
    expect(hit.indices).toEqual([0, 2]); // C-a-r
    const [prefix] = matchSuggestions('car', ['Carousel'], {});
    expect(prefix.indices).toEqual([0, 1, 2]);
  });

  it('matches the label, not the value, and never the description', () => {
    const items = [{ value: 'id-1', label: 'Carousel', description: 'zzz' }];
    expect(matchSuggestions('carousel', items, {})).toHaveLength(1);
    expect(matchSuggestions('id-1', items, {})).toEqual([]);
    expect(matchSuggestions('zzz', items, {})).toEqual([]);
  });

  it('scores a word-boundary hit above a mid-word one', () => {
    // Neither contains the literal 'db', so both land in the fuzzy tier and
    // only the boundary bonus separates them.
    const ranked = matchSuggestions('db', ['Adobe Bricks', 'Dashboard Builder'], {});
    expect(ranked[0].suggestion.value).toBe('Dashboard Builder');
  });

  it('ranks a literal substring above a word-boundary subsequence', () => {
    // 'sandbox' really does contain 'db', so the contains tier outranks the
    // boundary hit in 'Dashboard' — tiers beat bonuses, by design.
    const ranked = matchSuggestions('db', ['Sandbox Dweller', 'Dashboard Builder'], {});
    expect(ranked[0].suggestion.value).toBe('Sandbox Dweller');
  });

  it('normalises loose string input', () => {
    expect(toSuggestion('Card')).toEqual({ value: 'Card' });
    expect(toSuggestion({ value: 'a', label: 'b' })).toEqual({ value: 'a', label: 'b' });
  });
});
