'use client';
import * as React from 'react';

/** `0:42`, or `1:02:03` once the duration runs past an hour. */
export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    : `${m}:${String(s).padStart(2, '0')}`;
}

export interface VideoState {
  playing: boolean;
  waiting: boolean;
  ended: boolean;
  currentTime: number;
  duration: number;
  buffered: number;
  volume: number;
  muted: boolean;
  rate: number;
  fullscreen: boolean;
  pip: boolean;
  error: string | null;
}

const INITIAL: VideoState = {
  playing: false,
  waiting: false,
  ended: false,
  currentTime: 0,
  duration: 0,
  buffered: 0,
  volume: 1,
  muted: false,
  rate: 1,
  fullscreen: false,
  pip: false,
  error: null,
};

/**
 * Mirrors a <video> element's state into React.
 *
 * Everything is driven from the element's own events rather than from local
 * state, so the UI stays correct when playback is changed from outside the
 * component — the OS media keys, PiP window, or a consumer calling play() on
 * the ref all land here.
 */
export function useVideoPlayer(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  containerRef: React.RefObject<HTMLElement | null>
) {
  const [state, setState] = React.useState<VideoState>(INITIAL);
  const patch = React.useCallback(
    (p: Partial<VideoState>) => setState((s) => ({ ...s, ...p })),
    []
  );

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const readBuffered = () => {
      const { buffered, duration } = video;
      if (!buffered.length || !Number.isFinite(duration) || duration === 0) return 0;
      // The range covering the playhead, not simply the last one — with a
      // seek-ahead there can be several disjoint ranges.
      for (let i = 0; i < buffered.length; i++) {
        if (buffered.start(i) <= video.currentTime && video.currentTime <= buffered.end(i)) {
          return buffered.end(i) / duration;
        }
      }
      return buffered.end(buffered.length - 1) / duration;
    };

    const onLoaded = () =>
      patch({
        duration: video.duration,
        volume: video.volume,
        muted: video.muted,
        rate: video.playbackRate,
        error: null,
      });
    const onTime = () => patch({ currentTime: video.currentTime, buffered: readBuffered() });
    const onPlay = () => patch({ playing: true, ended: false });
    const onPause = () => patch({ playing: false });
    const onWaiting = () => patch({ waiting: true });
    const onPlaying = () => patch({ waiting: false, playing: true });
    const onEnded = () => patch({ playing: false, ended: true });
    const onVolume = () => patch({ volume: video.volume, muted: video.muted });
    const onRate = () => patch({ rate: video.playbackRate });
    const onProgress = () => patch({ buffered: readBuffered() });
    const onError = () =>
      patch({
        error: video.error?.message || 'This video could not be played.',
        waiting: false,
        playing: false,
      });

    const events: [string, EventListener][] = [
      ['loadedmetadata', onLoaded],
      ['durationchange', onLoaded],
      ['timeupdate', onTime],
      ['play', onPlay],
      ['pause', onPause],
      ['waiting', onWaiting],
      ['playing', onPlaying],
      ['ended', onEnded],
      ['volumechange', onVolume],
      ['ratechange', onRate],
      ['progress', onProgress],
      ['error', onError],
    ];
    for (const [name, handler] of events) video.addEventListener(name, handler);

    // Metadata may already be there if the element mounted with a cached source.
    if (video.readyState >= 1) onLoaded();

    return () => {
      for (const [name, handler] of events) video.removeEventListener(name, handler);
    };
  }, [videoRef, patch]);

  // Fullscreen and PiP are document-level, so they need their own listeners —
  // the user can leave either with Escape or the browser's own chrome.
  React.useEffect(() => {
    const onFsChange = () =>
      patch({ fullscreen: document.fullscreenElement === containerRef.current });
    const video = videoRef.current;
    const onEnterPip = () => patch({ pip: true });
    const onLeavePip = () => patch({ pip: false });

    document.addEventListener('fullscreenchange', onFsChange);
    video?.addEventListener('enterpictureinpicture', onEnterPip);
    video?.addEventListener('leavepictureinpicture', onLeavePip);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      video?.removeEventListener('enterpictureinpicture', onEnterPip);
      video?.removeEventListener('leavepictureinpicture', onLeavePip);
    };
  }, [containerRef, videoRef, patch]);

  /* ── controls ── */

  const controls = React.useMemo(() => {
    const el = () => videoRef.current;
    return {
      play: () => {
        // play() rejects when autoplay policy blocks it; surface it rather than
        // leaving an unhandled rejection in the console.
        el()
          ?.play()
          .catch((e: unknown) =>
            patch({ error: e instanceof Error ? e.message : 'Playback was blocked.' })
          );
      },
      pause: () => el()?.pause(),
      toggle: () => {
        const v = el();
        if (!v) return;
        if (v.paused) controls.play();
        else v.pause();
      },
      seek: (time: number) => {
        const v = el();
        if (!v || !Number.isFinite(v.duration)) return;
        v.currentTime = Math.min(Math.max(time, 0), v.duration);
      },
      skip: (delta: number) => {
        const v = el();
        if (v) controls.seek(v.currentTime + delta);
      },
      setVolume: (value: number) => {
        const v = el();
        if (!v) return;
        v.volume = Math.min(Math.max(value, 0), 1);
        // Nudging the slider up should also unmute — otherwise it looks broken.
        if (value > 0 && v.muted) v.muted = false;
      },
      toggleMute: () => {
        const v = el();
        if (v) v.muted = !v.muted;
      },
      setRate: (rate: number) => {
        const v = el();
        if (v) v.playbackRate = rate;
      },
      toggleFullscreen: () => {
        const container = containerRef.current;
        if (!container) return;
        if (document.fullscreenElement === container) void document.exitFullscreen?.();
        else void container.requestFullscreen?.();
      },
      togglePip: () => {
        const v = el();
        if (!v || !document.pictureInPictureEnabled) return;
        if (document.pictureInPictureElement === v) void document.exitPictureInPicture?.();
        else void v.requestPictureInPicture?.();
      },
    };
  }, [videoRef, containerRef, patch]);

  return { state, controls };
}
