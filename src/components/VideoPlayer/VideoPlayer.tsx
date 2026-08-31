'use client';
import * as React from 'react';
import {
  videoPlayerStyles,
  videoBase,
  posterBase,
  scrimBase,
  controlsBase,
  controlsHiddenBase,
  controlRowBase,
  controlButtonBase,
  bigPlayBase,
  seekBase,
  seekTrackBase,
  seekBufferedBase,
  seekProgressBase,
  seekThumbBase,
  seekInputBase,
  timeBase,
  volumeWrapBase,
  volumeSliderBase,
  menuBase,
  menuItemBase,
  spinnerOverlayBase,
  errorOverlayBase,
} from './VideoPlayer.styles';
import { useVideoPlayer, formatTime } from './useVideoPlayer';
export { formatTime } from './useVideoPlayer';
export type { VideoState } from './useVideoPlayer';
import { cn } from '../../utils/cn';
import type { SlotClassNames } from '../../utils/slots';

export type VideoPlayerSlot =
  | 'base'
  | 'video'
  | 'poster'
  | 'scrim'
  | 'controls'
  | 'seek'
  | 'time'
  | 'button'
  | 'bigPlay'
  | 'menu'
  | 'error';

export interface VideoPlayerProps
  extends Omit<React.VideoHTMLAttributes<HTMLVideoElement>, 'controls' | 'onError'> {
  src: string;
  poster?: string;
  /** Aspect ratio of the frame, e.g. `16/9`. Ignored when `height` is set. */
  aspectRatio?: string;
  /** Show the browser's own controls instead of the themed ones. */
  nativeControls?: boolean;
  /** Playback speeds offered in the settings menu. */
  playbackRates?: number[];
  /** Seconds skipped by the arrow keys and the skip buttons. */
  skipSeconds?: number;
  showSkipButtons?: boolean;
  showVolume?: boolean;
  showPip?: boolean;
  showFullscreen?: boolean;
  showSettings?: boolean;
  /** Hide the controls after this many ms of no pointer movement. 0 keeps them. */
  autoHideDelay?: number;
  /** Extra nodes placed at the right end of the control bar. */
  actions?: React.ReactNode;
  onPlaybackError?: (message: string) => void;
  classNames?: SlotClassNames<VideoPlayerSlot>;
}

/* ─── icons ─── */
const I = {
  play: <path d="M4 2.5v10l9-5-9-5Z" fill="currentColor" />,
  pause: <path d="M5 3h2v9H5V3Zm4 0h2v9H9V3Z" fill="currentColor" />,
  replay: (
    <path
      d="M2.5 7.5a5 5 0 1 0 1.6-3.7M2.5 3v3h3"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  volume: (
    <path
      d="M3 6v3h2l3 2.5v-8L5 6H3Zm7.2-.6a3 3 0 0 1 0 4.2M12 3.8a5.5 5.5 0 0 1 0 7.4"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  muted: (
    <path
      d="M3 6v3h2l3 2.5v-8L5 6H3Zm7 0 3 3m0-3-3 3"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  back: (
    <path
      d="M7.5 3.5 4 6l3.5 2.5v-5ZM12 3.5 8.5 6 12 8.5v-5Z"
      fill="currentColor"
    />
  ),
  forward: <path d="M7.5 3.5 11 6 7.5 8.5v-5ZM3 3.5 6.5 6 3 8.5v-5Z" fill="currentColor" />,
  gear: (
    <>
      <circle cx="7.5" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path
        d="M7.5 1.5v1.6m0 8.8v1.6M13.5 7.5h-1.6m-8.8 0H1.5m9.7-4.2-1.1 1.1M4.9 10.1l-1.1 1.1m7.4 0-1.1-1.1M4.9 4.9 3.8 3.8"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </>
  ),
  pip: (
    <>
      <rect x="1.5" y="3" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <rect x="7.5" y="7" width="5" height="4" rx="1" fill="currentColor" />
    </>
  ),
  expand: (
    <path
      d="M5.5 1.5h-4v4M9.5 1.5h4v4M9.5 13.5h4v-4M5.5 13.5h-4v-4"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  collapse: (
    <path
      d="M1.5 5.5h4v-4M13.5 5.5h-4v-4M13.5 9.5h-4v4M1.5 9.5h4v4"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
};

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 15 15" aria-hidden="true">
    {children}
  </svg>
);

export const VideoPlayer = React.forwardRef<HTMLVideoElement, VideoPlayerProps>(
  (
    {
      src,
      poster,
      aspectRatio = '16/9',
      nativeControls = false,
      playbackRates = [0.5, 0.75, 1, 1.25, 1.5, 2],
      skipSeconds = 10,
      showSkipButtons = true,
      showVolume = true,
      showPip = true,
      showFullscreen = true,
      showSettings = true,
      autoHideDelay = 2500,
      actions,
      onPlaybackError,
      className,
      classNames,
      style,
      ...props
    },
    ref
  ) => {
    const videoRef = React.useRef<HTMLVideoElement>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => videoRef.current as HTMLVideoElement);

    const { state, controls } = useVideoPlayer(videoRef, containerRef);
    const [menuOpen, setMenuOpen] = React.useState(false);
    const [pointerActive, setPointerActive] = React.useState(true);
    const hideTimer = React.useRef<number>();

    React.useEffect(() => {
      if (state.error) onPlaybackError?.(state.error);
    }, [state.error, onPlaybackError]);

    // Controls stay up while paused, while a menu is open, and for a beat after
    // the pointer moves — hiding them mid-interaction is the usual annoyance.
    const keepVisible = !state.playing || menuOpen || state.error !== null;
    const controlsVisible = keepVisible || pointerActive;

    const nudge = React.useCallback(() => {
      setPointerActive(true);
      window.clearTimeout(hideTimer.current);
      if (autoHideDelay > 0) {
        hideTimer.current = window.setTimeout(() => setPointerActive(false), autoHideDelay);
      }
    }, [autoHideDelay]);

    React.useEffect(() => () => window.clearTimeout(hideTimer.current), []);

    React.useEffect(() => {
      if (!menuOpen) return;
      const close = (e: PointerEvent) => {
        if (!containerRef.current?.contains(e.target as Node)) setMenuOpen(false);
      };
      document.addEventListener('pointerdown', close, true);
      return () => document.removeEventListener('pointerdown', close, true);
    }, [menuOpen]);

    const onKeyDown = (e: React.KeyboardEvent) => {
      // Let the seek and volume sliders keep their own arrow handling.
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      const handlers: Record<string, () => void> = {
        ' ': controls.toggle,
        k: controls.toggle,
        ArrowRight: () => controls.skip(skipSeconds),
        ArrowLeft: () => controls.skip(-skipSeconds),
        ArrowUp: () => controls.setVolume(state.volume + 0.1),
        ArrowDown: () => controls.setVolume(state.volume - 0.1),
        m: controls.toggleMute,
        f: controls.toggleFullscreen,
        Home: () => controls.seek(0),
        End: () => controls.seek(state.duration),
      };
      const handler = handlers[e.key];
      if (handler) {
        e.preventDefault();
        handler();
        nudge();
      }
    };

    const progress = state.duration ? state.currentTime / state.duration : 0;

    const button = (
      label: string,
      onClick: () => void,
      children: React.ReactNode,
      extra?: Record<string, unknown>
    ) => (
      <button
        type="button"
        data-slot="button"
        aria-label={label}
        title={label}
        onClick={onClick}
        className={cn(controlButtonBase, classNames?.button)}
        {...extra}
      >
        {children}
      </button>
    );

    return (
      <div
        ref={containerRef}
        data-slot="base"
        data-playing={state.playing || undefined}
        data-fullscreen={state.fullscreen || undefined}
        tabIndex={0}
        role="region"
        aria-label="Video player"
        onKeyDown={onKeyDown}
        onPointerMove={nudge}
        onPointerLeave={() => state.playing && setPointerActive(false)}
        style={{ aspectRatio, ...style }}
        className={cn(
          videoPlayerStyles(),
          !controlsVisible && 'cursor-none',
          classNames?.base,
          className
        )}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls={nativeControls}
          playsInline
          data-slot="video"
          onClick={() => !nativeControls && controls.toggle()}
          className={cn(videoBase, classNames?.video)}
          {...props}
        />

        {state.waiting && !state.error && (
          <div className={spinnerOverlayBase} aria-hidden="true">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/25 border-t-white" />
          </div>
        )}

        {!nativeControls && !state.playing && !state.waiting && !state.error && (
          <button
            type="button"
            data-slot="bigPlay"
            // A pointer affordance only: the control bar already exposes Play,
            // and two buttons with the same accessible name is a screen-reader
            // duplicate. Keyboard users get the bar button, or Space.
            aria-hidden="true"
            tabIndex={-1}
            onClick={() => (state.ended ? (controls.seek(0), controls.play()) : controls.play())}
            className={cn(bigPlayBase, classNames?.bigPlay)}
          >
            <Icon>{state.ended ? I.replay : I.play}</Icon>
          </button>
        )}

        {state.error && (
          <div role="alert" data-slot="error" className={cn(errorOverlayBase, classNames?.error)}>
            <p className="text-sm font-medium text-veil-text-primary">Playback failed</p>
            <p className="text-[13px] text-veil-text-muted">{state.error}</p>
          </div>
        )}

        {!nativeControls && (
          <>
            <div
              aria-hidden="true"
              data-slot="scrim"
              className={cn(scrimBase, !controlsVisible && 'opacity-0', classNames?.scrim)}
            />

            <div
              data-slot="controls"
              className={cn(
                controlsBase,
                !controlsVisible && controlsHiddenBase,
                classNames?.controls
              )}
            >
              {/* seek */}
              <div data-slot="seek" className={cn(seekBase, classNames?.seek)}>
                <div className={seekTrackBase}>
                  <div className={seekBufferedBase} style={{ width: `${state.buffered * 100}%` }} />
                  <div className={seekProgressBase} style={{ width: `${progress * 100}%` }} />
                </div>
                <div className={seekThumbBase} style={{ left: `${progress * 100}%` }} />
                <input
                  type="range"
                  min={0}
                  max={state.duration || 0}
                  step={0.1}
                  value={state.currentTime}
                  onChange={(e) => controls.seek(Number(e.target.value))}
                  aria-label="Seek"
                  aria-valuetext={`${formatTime(state.currentTime)} of ${formatTime(state.duration)}`}
                  className={seekInputBase}
                />
              </div>

              <div className={controlRowBase}>
                {button(
                  state.playing ? 'Pause' : state.ended ? 'Replay' : 'Play',
                  state.ended ? () => (controls.seek(0), controls.play()) : controls.toggle,
                  <Icon>{state.playing ? I.pause : state.ended ? I.replay : I.play}</Icon>
                )}

                {showSkipButtons && (
                  <>
                    {button(`Back ${skipSeconds} seconds`, () => controls.skip(-skipSeconds), (
                      <Icon>{I.back}</Icon>
                    ))}
                    {button(`Forward ${skipSeconds} seconds`, () => controls.skip(skipSeconds), (
                      <Icon>{I.forward}</Icon>
                    ))}
                  </>
                )}

                {showVolume && (
                  <div className={cn(volumeWrapBase, 'group/volume')}>
                    {button(
                      state.muted || state.volume === 0 ? 'Unmute' : 'Mute',
                      controls.toggleMute,
                      <Icon>{state.muted || state.volume === 0 ? I.muted : I.volume}</Icon>
                    )}
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={state.muted ? 0 : state.volume}
                      onChange={(e) => controls.setVolume(Number(e.target.value))}
                      aria-label="Volume"
                      className={volumeSliderBase}
                    />
                  </div>
                )}

                <span data-slot="time" className={cn(timeBase, classNames?.time)}>
                  {formatTime(state.currentTime)} / {formatTime(state.duration)}
                </span>

                <span className="flex-1" />

                {actions}

                {showSettings && (
                  <div className="relative">
                    {button(
                      'Playback speed',
                      () => setMenuOpen((o) => !o),
                      <Icon>{I.gear}</Icon>,
                      { 'aria-haspopup': 'menu', 'aria-expanded': menuOpen }
                    )}
                    {menuOpen && (
                      <div
                        role="menu"
                        data-slot="menu"
                        aria-label="Playback speed"
                        className={cn(menuBase, classNames?.menu)}
                      >
                        {playbackRates.map((rate) => (
                          <button
                            key={rate}
                            type="button"
                            role="menuitemradio"
                            aria-checked={state.rate === rate}
                            data-active={state.rate === rate}
                            onClick={() => {
                              controls.setRate(rate);
                              setMenuOpen(false);
                            }}
                            className={menuItemBase}
                          >
                            {rate === 1 ? 'Normal' : `${rate}×`}
                            {state.rate === rate && <span aria-hidden="true">✓</span>}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {showPip &&
                  button('Picture in picture', controls.togglePip, <Icon>{I.pip}</Icon>)}

                {showFullscreen &&
                  button(
                    state.fullscreen ? 'Exit full screen' : 'Full screen',
                    controls.toggleFullscreen,
                    <Icon>{state.fullscreen ? I.collapse : I.expand}</Icon>
                  )}
              </div>
            </div>
          </>
        )}

        {/* Poster stays under a paused, unstarted video so the first frame is never blank. */}
        {poster && !state.playing && state.currentTime === 0 && !state.error && (
          <img
            src={poster}
            alt=""
            aria-hidden="true"
            data-slot="poster"
            className={cn(posterBase, '-z-10', classNames?.poster)}
          />
        )}
      </div>
    );
  }
);

VideoPlayer.displayName = 'VideoPlayer';
