/**
 * Suggestion matching for SearchInput.
 *
 * Kept dependency-free and out of the component so the scoring can be tested
 * on its own — and so a consumer can reuse it to pre-filter server-side.
 */

export type SearchMatchMode = 'fuzzy' | 'contains' | 'startsWith' | 'exact';

export interface SearchSuggestion {
  /** The text put into the input when this suggestion is chosen. */
  value: string;
  /** Display text. Defaults to `value`, and is what the query matches against. */
  label?: string;
  /** Secondary line, shown under the label. Not matched against. */
  description?: string;
  disabled?: boolean;
}

export interface SuggestionMatch {
  suggestion: SearchSuggestion;
  /** Higher is a better match. Comparable only within one result set. */
  score: number;
  /** Indices into the label that the query hit, for highlighting. */
  indices: number[];
}

/*
 * Tiers, not weights: an exact hit must outrank every prefix hit, which must
 * outrank every substring hit, which must outrank a loose subsequence — no
 * amount of per-character bonus should let a scattered fuzzy match jump above
 * something the user typed in full.
 */
const TIER_EXACT = 4000;
const TIER_PREFIX = 3000;
const TIER_CONTAINS = 2000;

const BONUS_BOUNDARY = 20;
const BONUS_CONSECUTIVE = 15;
const SCORE_CHAR = 4;
const PENALTY_GAP = 2;
const PENALTY_CAP = 20;

const BOUNDARY_CHARS = new Set([' ', '-', '_', '/', '.', ':', ',', '(', '[']);

function isBoundary(text: string, i: number): boolean {
  return i === 0 || BOUNDARY_CHARS.has(text[i - 1]);
}

function range(start: number, length: number): number[] {
  return Array.from({ length }, (_, i) => start + i);
}

/**
 * Greedy left-to-right subsequence match, rewarding hits that start a word and
 * hits that run together, and penalising the gaps between them.
 */
function fuzzyScore(text: string, query: string): { score: number; indices: number[] } | null {
  const indices: number[] = [];
  let score = 0;
  let qi = 0;
  let prev = -1;

  for (let i = 0; i < text.length && qi < query.length; i++) {
    if (text[i] !== query[qi]) continue;

    score += SCORE_CHAR;
    if (isBoundary(text, i)) score += BONUS_BOUNDARY;
    if (prev === i - 1) score += BONUS_CONSECUTIVE;
    else if (prev !== -1) score -= Math.min((i - prev - 1) * PENALTY_GAP, PENALTY_CAP);

    indices.push(i);
    prev = i;
    qi++;
  }

  // Every query character has to land somewhere, in order.
  if (qi < query.length) return null;

  // A match buried deep in the text is worth less than one near the front.
  score -= Math.min(indices[0], PENALTY_CAP);
  return { score, indices };
}

function scoreOne(
  text: string,
  query: string,
  mode: SearchMatchMode
): { score: number; indices: number[] } | null {
  if (text === query) return { score: TIER_EXACT, indices: range(0, text.length) };
  if (mode === 'exact') return null;

  if (text.startsWith(query)) {
    // Shorter labels are the tighter match: "car" beats "carousel" for "car".
    return { score: TIER_PREFIX - text.length, indices: range(0, query.length) };
  }
  if (mode === 'startsWith') return null;

  const at = text.indexOf(query);
  if (at !== -1) return { score: TIER_CONTAINS - at, indices: range(at, query.length) };
  if (mode === 'contains') return null;

  return fuzzyScore(text, query);
}

/** Normalise the loose `string | SearchSuggestion` input to one shape. */
export function toSuggestion(item: string | SearchSuggestion): SearchSuggestion {
  return typeof item === 'string' ? { value: item } : item;
}

export interface MatchOptions {
  mode?: SearchMatchMode;
  caseSensitive?: boolean;
  /** Maximum results returned. `0` means no limit. */
  limit?: number;
}

/**
 * Rank `suggestions` against `query`, best first. An empty query returns the
 * list unfiltered so the dropdown can act as a plain list of options.
 */
export function matchSuggestions(
  query: string,
  suggestions: readonly (string | SearchSuggestion)[],
  { mode = 'fuzzy', caseSensitive = false, limit = 0 }: MatchOptions = {}
): SuggestionMatch[] {
  const items = suggestions.map(toSuggestion);
  const trimmed = query.trim();
  const cap = (list: SuggestionMatch[]) => (limit > 0 ? list.slice(0, limit) : list);

  if (!trimmed) {
    return cap(items.map((suggestion) => ({ suggestion, score: 0, indices: [] })));
  }

  const needle = caseSensitive ? trimmed : trimmed.toLowerCase();

  const matches: SuggestionMatch[] = [];
  for (const suggestion of items) {
    const label = suggestion.label ?? suggestion.value;
    const hay = caseSensitive ? label : label.toLowerCase();
    const hit = scoreOne(hay, needle, mode);
    if (hit) matches.push({ suggestion, score: hit.score, indices: hit.indices });
  }

  matches.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const al = a.suggestion.label ?? a.suggestion.value;
    const bl = b.suggestion.label ?? b.suggestion.value;
    // Ties break on the shorter, then alphabetical, label — so equal-scoring
    // results keep a stable, predictable order between renders.
    return al.length - bl.length || al.localeCompare(bl);
  });

  return cap(matches);
}
