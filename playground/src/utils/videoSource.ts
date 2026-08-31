/**
 * Works out what a pasted URL actually is.
 *
 * The distinction matters because a <video> element can only play a real media
 * file. YouTube and Vimeo serve adaptive streams behind their own players, so
 * the themed controls cannot drive them — those fall back to a provider iframe.
 */

export type VideoSourceKind = 'file' | 'youtube' | 'vimeo' | 'invalid';

export interface ParsedVideoSource {
  kind: VideoSourceKind;
  /** Passed to <video src> for `file`. */
  url: string;
  /** Passed to <iframe src> for the embeddable providers. */
  embedUrl?: string;
  /** Provider video id, when there is one. */
  id?: string;
  /** Start offset in seconds, if the URL carried one. */
  start?: number;
  label: string;
  reason?: string;
}

const MEDIA_EXT = /\.(mp4|webm|ogg|ogv|mov|m4v|mkv|avi)(\?|#|$)/i;
const STREAM_EXT = /\.(m3u8|mpd)(\?|#|$)/i;

/** `90`, `1m30s`, `2h3m4s` — YouTube accepts all of these in `t`. */
function parseStart(raw: string | null): number | undefined {
  if (!raw) return undefined;
  if (/^\d+$/.test(raw)) return Number(raw);
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(raw);
  if (!m || !m[0]) return undefined;
  const [, h, min, s] = m;
  const total = Number(h ?? 0) * 3600 + Number(min ?? 0) * 60 + Number(s ?? 0);
  return total || undefined;
}

export function parseVideoSource(input: string): ParsedVideoSource {
  const raw = input.trim();
  if (!raw) return { kind: 'invalid', url: '', label: '', reason: 'Enter a video URL.' };

  // Relative paths (the bundled sample) never parse as a URL.
  if (raw.startsWith('/') || raw.startsWith('./')) {
    return { kind: 'file', url: raw, label: 'Local file' };
  }

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return {
      kind: 'invalid',
      url: raw,
      label: '',
      reason: 'That does not look like a URL. Include https://',
    };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:' && parsed.protocol !== 'blob:') {
    return { kind: 'invalid', url: raw, label: '', reason: 'Only http and https URLs can be played.' };
  }

  const host = parsed.hostname.replace(/^www\./, '');

  /* ── YouTube ── */
  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    const id =
      parsed.searchParams.get('v') ??
      /^\/(?:embed|shorts|v|live)\/([\w-]{6,})/.exec(parsed.pathname)?.[1];
    if (!id) {
      return { kind: 'invalid', url: raw, label: 'YouTube', reason: 'No video id in that YouTube URL.' };
    }
    const start = parseStart(parsed.searchParams.get('t') ?? parsed.searchParams.get('start'));
    const q = new URLSearchParams({ rel: '0', modestbranding: '1' });
    if (start) q.set('start', String(start));
    return {
      kind: 'youtube',
      url: raw,
      id,
      start,
      // nocookie so the docs do not set advertising cookies on a reader.
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?${q.toString()}`,
      label: 'YouTube',
    };
  }

  if (host === 'youtu.be') {
    const id = parsed.pathname.slice(1).split('/')[0];
    if (!id) return { kind: 'invalid', url: raw, label: 'YouTube', reason: 'No video id in that link.' };
    const start = parseStart(parsed.searchParams.get('t'));
    const q = new URLSearchParams({ rel: '0', modestbranding: '1' });
    if (start) q.set('start', String(start));
    return {
      kind: 'youtube',
      url: raw,
      id,
      start,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?${q.toString()}`,
      label: 'YouTube',
    };
  }

  /* ── Vimeo ── */
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const id = /(\d{6,})/.exec(parsed.pathname)?.[1];
    if (!id) return { kind: 'invalid', url: raw, label: 'Vimeo', reason: 'No video id in that Vimeo URL.' };
    return {
      kind: 'vimeo',
      url: raw,
      id,
      embedUrl: `https://player.vimeo.com/video/${id}`,
      label: 'Vimeo',
    };
  }

  /* ── direct media ── */
  if (MEDIA_EXT.test(parsed.pathname)) {
    return { kind: 'file', url: raw, label: `Direct ${MEDIA_EXT.exec(parsed.pathname)![1].toUpperCase()}` };
  }

  if (STREAM_EXT.test(parsed.pathname)) {
    return {
      kind: 'file',
      url: raw,
      label: 'Adaptive stream',
      reason:
        'HLS and DASH need a streaming library; Safari plays HLS natively, most other browsers will not.',
    };
  }

  // No recognisable extension — hand it to the element and let it decide.
  return {
    kind: 'file',
    url: raw,
    label: 'Direct URL',
    reason: 'No media extension — this will only play if the server sends a video content type.',
  };
}
