import { useMemo, useState } from 'react';
import { VideoPlayer, Button, Input, Switch, Badge } from 'veil-uikit';
import { parseVideoSource } from '../utils/videoSource';
import { HighlightedCode } from './CodeBlock';

const PRESETS = [
  { label: 'Bundled sample', url: './sample.mp4' },
  { label: 'MP4 (Big Buck Bunny)', url: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4' },
  { label: 'WebM', url: 'https://test-videos.co.uk/vids/jellyfish/webm/vp9/360/Jellyfish_360_10s_1MB.webm' },
  { label: 'YouTube', url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ' },
];

const RATIOS = ['16/9', '4/3', '1/1', '21/9'];

export function VideoSourceStudio() {
  const [draft, setDraft] = useState('./sample.mp4');
  const [committed, setCommitted] = useState('./sample.mp4');

  const [aspectRatio, setAspectRatio] = useState('16/9');
  const [skipSeconds, setSkipSeconds] = useState(10);
  const [autoHideDelay, setAutoHideDelay] = useState(2500);
  const [showSkipButtons, setShowSkip] = useState(true);
  const [showVolume, setShowVolume] = useState(true);
  const [showSettings, setShowSettings] = useState(true);
  const [showPip, setShowPip] = useState(true);
  const [showFullscreen, setShowFullscreen] = useState(true);
  const [nativeControls, setNativeControls] = useState(false);

  const [playbackError, setPlaybackError] = useState<string | null>(null);

  const source = useMemo(() => parseVideoSource(committed), [committed]);
  const isEmbed = source.kind === 'youtube' || source.kind === 'vimeo';

  const load = () => {
    setPlaybackError(null);
    setCommitted(draft);
  };

  const snippet = [
    '<VideoPlayer',
    `  src="${source.kind === 'file' ? source.url : '/your-video.mp4'}"`,
    aspectRatio !== '16/9' ? `  aspectRatio="${aspectRatio}"` : null,
    skipSeconds !== 10 ? `  skipSeconds={${skipSeconds}}` : null,
    autoHideDelay !== 2500 ? `  autoHideDelay={${autoHideDelay}}` : null,
    !showSkipButtons ? '  showSkipButtons={false}' : null,
    !showVolume ? '  showVolume={false}' : null,
    !showSettings ? '  showSettings={false}' : null,
    !showPip ? '  showPip={false}' : null,
    !showFullscreen ? '  showFullscreen={false}' : null,
    nativeControls ? '  nativeControls' : null,
    '/>',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="veil-studio space-y-4">
      {/* ── source ── */}
      <div className="rounded-veil-lg border border-veil-border bg-veil-surface/40 p-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            placeholder="Paste a video URL — .mp4, .webm, YouTube or Vimeo"
            aria-label="Video URL"
            className="flex-1"
          />
          <Button onClick={load}>Load</Button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] uppercase tracking-wider text-veil-text-muted">
            Try
          </span>
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              onClick={() => {
                setDraft(preset.url);
                setPlaybackError(null);
                setCommitted(preset.url);
              }}
              className="rounded-veil border border-veil-border-subtle px-2 py-1 text-[12px] text-veil-text-secondary transition-colors hover:border-veil-border-strong hover:text-veil-text-primary"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {source.kind === 'invalid' ? (
            <span className="text-[12px] font-medium text-veil-danger">{source.reason}</span>
          ) : (
            <>
              <Badge variant={isEmbed ? 'warning' : 'success'}>{source.label}</Badge>
              {source.reason && (
                <span className="text-[12px] text-veil-text-muted">{source.reason}</span>
              )}
            </>
          )}
        </div>
      </div>

      <div className="veil-studio-split">
        {/* ── preview ── */}
        <div className="min-w-0">
          {source.kind === 'invalid' ? (
            <div
              className="flex items-center justify-center rounded-veil-lg border border-dashed border-veil-border text-sm text-veil-text-muted"
              style={{ aspectRatio }}
            >
              Nothing to play
            </div>
          ) : isEmbed ? (
            <>
              <div
                className="overflow-hidden rounded-veil-lg border border-veil-border bg-black"
                style={{ aspectRatio }}
              >
                <iframe
                  key={source.embedUrl}
                  src={source.embedUrl}
                  title={`${source.label} player`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <p className="mt-2 text-[12px] leading-relaxed text-veil-text-muted">
                <strong className="font-medium text-veil-text-secondary">
                  These are {source.label}&rsquo;s controls, not veil-ui&rsquo;s.
                </strong>{' '}
                {source.label} serves adaptive streams through its own player rather than a file a{' '}
                <code className="text-veil-text-secondary">&lt;video&gt;</code> element can load, so
                the themed controls cannot drive it. Paste a direct{' '}
                <code className="text-veil-text-secondary">.mp4</code> or{' '}
                <code className="text-veil-text-secondary">.webm</code> link to get them back.
              </p>
            </>
          ) : (
            <>
              <VideoPlayer
                // Remount on a new source so state never carries across videos.
                key={source.url}
                src={source.url}
                aspectRatio={aspectRatio}
                skipSeconds={skipSeconds}
                autoHideDelay={autoHideDelay}
                showSkipButtons={showSkipButtons}
                showVolume={showVolume}
                showSettings={showSettings}
                showPip={showPip}
                showFullscreen={showFullscreen}
                nativeControls={nativeControls}
                onPlaybackError={setPlaybackError}
              />
              {playbackError && (
                <p className="mt-2 text-[12px] text-veil-danger">
                  {playbackError} — the host may block cross-origin playback, or the format may be
                  unsupported here.
                </p>
              )}
            </>
          )}
        </div>

        {/* ── controls ── */}
        <div className="space-y-4 rounded-veil-lg border border-veil-border bg-veil-surface/40 p-4">
          <div>
            <p className="mb-1.5 text-[11px] uppercase tracking-wider text-veil-text-muted">
              aspectRatio
            </p>
            <div className="flex flex-wrap gap-1">
              {RATIOS.map((r) => (
                <button
                  key={r}
                  onClick={() => setAspectRatio(r)}
                  className={`rounded-veil px-2 py-1 text-[12px] transition-colors ${
                    aspectRatio === r
                      ? 'bg-veil-accent text-veil-accent-ink'
                      : 'text-veil-text-secondary hover:bg-veil-text-primary/[0.06]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-4">
          <label className="block min-w-[180px] flex-1">
            <span className="text-[11px] uppercase tracking-wider text-veil-text-muted">
              skipSeconds — {skipSeconds}s
            </span>
            <input
              type="range"
              min={5}
              max={60}
              step={5}
              value={skipSeconds}
              onChange={(e) => setSkipSeconds(Number(e.target.value))}
              className="mt-1.5 w-full accent-veil-accent"
            />
          </label>

          <label className="block min-w-[180px] flex-1">
            <span className="text-[11px] uppercase tracking-wider text-veil-text-muted">
              autoHideDelay — {autoHideDelay === 0 ? 'never hides' : `${autoHideDelay}ms`}
            </span>
            <input
              type="range"
              min={0}
              max={6000}
              step={500}
              value={autoHideDelay}
              onChange={(e) => setAutoHideDelay(Number(e.target.value))}
              className="mt-1.5 w-full accent-veil-accent"
            />
          </label>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2.5 border-t border-veil-border-subtle pt-3">
            {(
              [
                ['showSkipButtons', showSkipButtons, setShowSkip],
                ['showVolume', showVolume, setShowVolume],
                ['showSettings', showSettings, setShowSettings],
                ['showPip', showPip, setShowPip],
                ['showFullscreen', showFullscreen, setShowFullscreen],
                ['nativeControls', nativeControls, setNativeControls],
              ] as const
            ).map(([name, value, set]) => (
              <Switch
                key={name}
                label={name}
                checked={value}
                onCheckedChange={set}
                size="sm"
                disabled={isEmbed}
              />
            ))}
          </div>

          {isEmbed && (
            <p className="text-[11px] leading-relaxed text-veil-text-muted">
              Disabled while an embed is showing — these are veil-ui props.
            </p>
          )}
        </div>
      </div>

      <HighlightedCode code={snippet} />
    </div>
  );
}
