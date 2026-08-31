import { describe, it, expect } from 'vitest';
import { parseVideoSource } from './videoSource';

describe('parseVideoSource', () => {
  it('treats relative paths as local files', () => {
    expect(parseVideoSource('./sample.mp4').kind).toBe('file');
    expect(parseVideoSource('/videos/clip.webm').kind).toBe('file');
  });

  it('recognises direct media by extension', () => {
    for (const ext of ['mp4', 'webm', 'ogg', 'mov', 'm4v']) {
      const r = parseVideoSource(`https://cdn.example.com/a.${ext}`);
      expect(r.kind).toBe('file');
      expect(r.label).toMatch(new RegExp(ext, 'i'));
    }
  });

  it('keeps query strings out of the extension test', () => {
    expect(parseVideoSource('https://cdn.example.com/a.mp4?token=abc').kind).toBe('file');
  });

  /* ── YouTube ── */

  it('reads the id from every YouTube URL shape', () => {
    const shapes = [
      'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      'https://youtube.com/watch?v=aqz-KE-bpKQ&list=PL123',
      'https://m.youtube.com/watch?v=aqz-KE-bpKQ',
      'https://youtu.be/aqz-KE-bpKQ',
      'https://www.youtube.com/embed/aqz-KE-bpKQ',
      'https://www.youtube.com/shorts/aqz-KE-bpKQ',
      'https://www.youtube.com/live/aqz-KE-bpKQ',
    ];
    for (const url of shapes) {
      const r = parseVideoSource(url);
      expect(r.kind, url).toBe('youtube');
      expect(r.id, url).toBe('aqz-KE-bpKQ');
    }
  });

  it('embeds through the no-cookie host', () => {
    expect(parseVideoSource('https://youtu.be/abc123').embedUrl).toContain('youtube-nocookie.com');
  });

  it('carries a numeric timestamp into the embed', () => {
    const r = parseVideoSource('https://youtu.be/abc123?t=90');
    expect(r.start).toBe(90);
    expect(r.embedUrl).toContain('start=90');
  });

  it('parses YouTube h/m/s timestamps', () => {
    expect(parseVideoSource('https://youtu.be/x?t=1m30s').start).toBe(90);
    expect(parseVideoSource('https://youtu.be/x?t=2h3m4s').start).toBe(7384);
    expect(parseVideoSource('https://youtu.be/x?t=45s').start).toBe(45);
  });

  it('omits start when there is no timestamp', () => {
    const r = parseVideoSource('https://youtu.be/abc123');
    expect(r.start).toBeUndefined();
    expect(r.embedUrl).not.toContain('start=');
  });

  it('rejects a YouTube URL with no id', () => {
    expect(parseVideoSource('https://www.youtube.com/watch').kind).toBe('invalid');
  });

  /* ── Vimeo ── */

  it('reads a Vimeo id', () => {
    const r = parseVideoSource('https://vimeo.com/76979871');
    expect(r.kind).toBe('vimeo');
    expect(r.embedUrl).toBe('https://player.vimeo.com/video/76979871');
  });

  it('handles a Vimeo player URL', () => {
    expect(parseVideoSource('https://player.vimeo.com/video/76979871').kind).toBe('vimeo');
  });

  /* ── invalid ── */

  it('rejects text that is not a URL', () => {
    const r = parseVideoSource('not a url');
    expect(r.kind).toBe('invalid');
    expect(r.reason).toMatch(/https/i);
  });

  it('rejects an empty string', () => {
    expect(parseVideoSource('   ').kind).toBe('invalid');
  });

  it('rejects non-http protocols', () => {
    expect(parseVideoSource('file:///etc/passwd').kind).toBe('invalid');
    expect(parseVideoSource('javascript:alert(1)').kind).toBe('invalid');
  });

  /* ── fallbacks ── */

  it('warns that a stream manifest needs a streaming library', () => {
    const r = parseVideoSource('https://cdn.example.com/master.m3u8');
    expect(r.kind).toBe('file');
    expect(r.reason).toMatch(/HLS|DASH/i);
  });

  it('passes an extensionless URL through with a caveat', () => {
    const r = parseVideoSource('https://example.com/stream');
    expect(r.kind).toBe('file');
    expect(r.reason).toMatch(/extension/i);
  });

  it('ignores surrounding whitespace', () => {
    expect(parseVideoSource('  https://youtu.be/abc123  ').kind).toBe('youtube');
  });
});
