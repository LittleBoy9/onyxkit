import { describe, it, expect, vi, beforeAll, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import * as React from 'react';
import { VideoPlayer } from './VideoPlayer';
import { formatTime } from './useVideoPlayer';

/**
 * jsdom implements no media pipeline: play() is undefined, duration is NaN, and
 * fullscreen/PiP do not exist. These stubs give the element just enough
 * behaviour to drive the component's own event handling.
 */
beforeAll(() => {
  Object.defineProperty(HTMLMediaElement.prototype, 'play', {
    configurable: true,
    value: function (this: HTMLMediaElement) {
      Object.defineProperty(this, 'paused', { configurable: true, value: false });
      this.dispatchEvent(new Event('play'));
      return Promise.resolve();
    },
  });
  Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
    configurable: true,
    value: function (this: HTMLMediaElement) {
      Object.defineProperty(this, 'paused', { configurable: true, value: true });
      this.dispatchEvent(new Event('pause'));
    },
  });
  Object.defineProperty(HTMLMediaElement.prototype, 'duration', {
    configurable: true,
    get() {
      return 120;
    },
  });
  Object.defineProperty(HTMLMediaElement.prototype, 'readyState', {
    configurable: true,
    get() {
      return 1;
    },
  });
  Object.defineProperty(document, 'pictureInPictureEnabled', { configurable: true, value: true });
});

const video = () => document.querySelector('video')!;

/** Fire an event on the element and let React's effects flush. */
const emit = (name: string) => act(() => void video().dispatchEvent(new Event(name)));

beforeEach(() => {
  vi.restoreAllMocks();
});

describe('formatTime', () => {
  it('formats under an hour as m:ss', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(42)).toBe('0:42');
    expect(formatTime(62)).toBe('1:02');
  });

  it('adds an hours field once past an hour', () => {
    expect(formatTime(3723)).toBe('1:02:03');
  });

  it('survives the NaN duration a media element reports before metadata', () => {
    expect(formatTime(NaN)).toBe('0:00');
    expect(formatTime(Infinity)).toBe('0:00');
    expect(formatTime(-5)).toBe('0:00');
  });
});

describe('VideoPlayer', () => {
  it('renders a video with the given source and poster', () => {
    render(<VideoPlayer src="/clip.mp4" poster="/poster.jpg" />);
    expect(video()).toHaveAttribute('src', '/clip.mp4');
    expect(video()).toHaveAttribute('poster', '/poster.jpg');
  });

  it('does not use the browser controls by default', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    expect(video()).not.toHaveAttribute('controls');
    expect(screen.getByLabelText('Seek')).toBeInTheDocument();
  });

  it('hands over to the native controls on request', () => {
    render(<VideoPlayer src="/clip.mp4" nativeControls />);
    expect(video()).toHaveAttribute('controls');
    expect(screen.queryByLabelText('Seek')).not.toBeInTheDocument();
  });

  it('plays and pauses from the control bar', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
  });

  // Present for the pointer, absent from the a11y tree — the bar button is the
  // accessible control, and duplicating its name would announce Play twice.
  it('keeps the centre play button out of the a11y tree', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    expect(document.querySelector('[data-slot="bigPlay"]')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getAllByRole('button', { name: 'Play' })).toHaveLength(1);
  });

  it('shows a centre play button only while paused', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    expect(document.querySelector('[data-slot="bigPlay"]')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    expect(document.querySelector('[data-slot="bigPlay"]')).not.toBeInTheDocument();
  });

  it('reflects the duration once metadata arrives', () => {
    const { container } = render(<VideoPlayer src="/clip.mp4" />);
    emit('loadedmetadata');
    // The duration half sits in its own span so it can drop out on a narrow
    // player, so assert on the combined text rather than one node.
    expect(container.querySelector('[data-slot="time"]')?.textContent).toBe('0:00 / 2:00');
  });

  it('seeks from the range input', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    emit('loadedmetadata');
    fireEvent.change(screen.getByLabelText('Seek'), { target: { value: '30' } });
    expect(video().currentTime).toBe(30);
  });

  it('clamps a seek to the duration', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    emit('loadedmetadata');
    fireEvent.change(screen.getByLabelText('Seek'), { target: { value: '9999' } });
    expect(video().currentTime).toBe(120);
  });

  it('skips forward and back by skipSeconds', () => {
    render(<VideoPlayer src="/clip.mp4" skipSeconds={5} />);
    emit('loadedmetadata');
    video().currentTime = 20;

    fireEvent.click(screen.getByRole('button', { name: 'Forward 5 seconds' }));
    expect(video().currentTime).toBe(25);

    fireEvent.click(screen.getByRole('button', { name: 'Back 5 seconds' }));
    expect(video().currentTime).toBe(20);
  });

  it('writes the jump length into the skip icons', () => {
    render(<VideoPlayer src="/clip.mp4" skipSeconds={30} />);
    expect(screen.getByRole('button', { name: 'Back 30 seconds' })).toHaveTextContent('30');
    expect(screen.getByRole('button', { name: 'Forward 30 seconds' })).toHaveTextContent('30');
  });

  it('allows different back and forward amounts', () => {
    render(<VideoPlayer src="/clip.mp4" skipBackSeconds={10} skipForwardSeconds={5} />);
    emit('loadedmetadata');
    video().currentTime = 40;

    fireEvent.click(screen.getByRole('button', { name: 'Forward 5 seconds' }));
    expect(video().currentTime).toBe(45);

    fireEvent.click(screen.getByRole('button', { name: 'Back 10 seconds' }));
    expect(video().currentTime).toBe(35);
  });

  it('flashes the jump on screen and clears it', () => {
    vi.useFakeTimers();
    try {
      render(<VideoPlayer src="/clip.mp4" skipSeconds={10} />);
      emit('loadedmetadata');

      act(() => {
        screen.getByRole('button', { name: 'Forward 10 seconds' }).click();
      });
      expect(screen.getByText('+10s')).toBeInTheDocument();

      act(() => {
        vi.advanceTimersByTime(600);
      });
      expect(screen.queryByText('+10s')).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it('never skips below zero', () => {
    render(<VideoPlayer src="/clip.mp4" skipSeconds={30} />);
    emit('loadedmetadata');
    video().currentTime = 5;
    fireEvent.click(screen.getByRole('button', { name: 'Back 30 seconds' }));
    expect(video().currentTime).toBe(0);
  });

  it('mutes and unmutes', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    fireEvent.click(screen.getByRole('button', { name: 'Mute' }));
    expect(video().muted).toBe(true);
    expect(screen.getByRole('button', { name: 'Unmute' })).toBeInTheDocument();
  });

  it('unmutes when the volume slider is raised', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    fireEvent.click(screen.getByRole('button', { name: 'Mute' }));
    fireEvent.change(screen.getByLabelText('Volume'), { target: { value: '0.6' } });

    expect(video().muted).toBe(false);
    expect(video().volume).toBeCloseTo(0.6);
  });

  it('changes the playback rate from the menu', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    fireEvent.click(screen.getByRole('button', { name: 'Playback speed' }));
    fireEvent.click(screen.getByRole('menuitemradio', { name: /1.5/ }));

    expect(video().playbackRate).toBe(1.5);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('offers only the rates it is given', () => {
    render(<VideoPlayer src="/clip.mp4" playbackRates={[1, 2]} />);
    fireEvent.click(screen.getByRole('button', { name: 'Playback speed' }));
    expect(screen.getAllByRole('menuitemradio')).toHaveLength(2);
  });

  it('offers a replay once the video ends', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    emit('ended');
    expect(screen.getByRole('button', { name: 'Replay' })).toBeInTheDocument();
  });

  it('shows a spinner while buffering', () => {
    const { container } = render(<VideoPlayer src="/clip.mp4" />);
    emit('waiting');
    expect(container.querySelector('.animate-spin')).toBeInTheDocument();

    emit('playing');
    expect(container.querySelector('.animate-spin')).not.toBeInTheDocument();
  });

  it('surfaces a playback error', () => {
    const onPlaybackError = vi.fn();
    render(<VideoPlayer src="/broken.mp4" onPlaybackError={onPlaybackError} />);
    emit('error');

    expect(screen.getByRole('alert')).toHaveTextContent(/playback failed/i);
    expect(onPlaybackError).toHaveBeenCalled();
  });

  /* ── keyboard ── */

  const player = () => screen.getByRole('region', { name: 'Video player' });

  it('toggles play with Space and k', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    fireEvent.keyDown(player(), { key: ' ' });
    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();

    fireEvent.keyDown(player(), { key: 'k' });
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
  });

  it('seeks with the arrow keys', () => {
    render(<VideoPlayer src="/clip.mp4" skipSeconds={10} />);
    emit('loadedmetadata');
    video().currentTime = 50;

    fireEvent.keyDown(player(), { key: 'ArrowRight' });
    expect(video().currentTime).toBe(60);
    fireEvent.keyDown(player(), { key: 'ArrowLeft' });
    expect(video().currentTime).toBe(50);
  });

  it('jumps to the start and end with Home and End', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    emit('loadedmetadata');

    fireEvent.keyDown(player(), { key: 'End' });
    expect(video().currentTime).toBe(120);
    fireEvent.keyDown(player(), { key: 'Home' });
    expect(video().currentTime).toBe(0);
  });

  it('mutes with m', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    fireEvent.keyDown(player(), { key: 'm' });
    expect(video().muted).toBe(true);
  });

  // The seek and volume sliders own their own arrow behaviour.
  it('leaves arrow keys alone inside a slider', () => {
    render(<VideoPlayer src="/clip.mp4" />);
    emit('loadedmetadata');
    video().currentTime = 50;

    fireEvent.keyDown(screen.getByLabelText('Seek'), { key: 'ArrowRight' });
    expect(video().currentTime).toBe(50);
  });

  /* ── composition ── */

  it('can hide individual controls', () => {
    render(
      <VideoPlayer
        src="/clip.mp4"
        showSkipButtons={false}
        showVolume={false}
        showSettings={false}
        showPip={false}
        showFullscreen={false}
      />
    );
    expect(screen.queryByLabelText('Volume')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Playback speed' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Full screen' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
  });

  // jsdom cannot evaluate @container, so assert the hooks the CSS keys off.
  it('marks the controls that drop out on a narrow player', () => {
    const { container } = render(<VideoPlayer src="/clip.mp4" />);
    expect(container.querySelector('[data-slot="base"]')).toHaveClass('onyx-player');
    expect(container.querySelectorAll('.onyx-player-optional-skip')).toHaveLength(2);
    expect(container.querySelectorAll('.onyx-player-optional-pip')).toHaveLength(1);
    expect(container.querySelectorAll('.onyx-player-optional-duration')).toHaveLength(1);
  });

  it('keeps a per-slot class override alongside the responsive class', () => {
    const { container } = render(
      <VideoPlayer src="/clip.mp4" classNames={{ button: 'custom-btn' }} />
    );
    const back = container.querySelector('[aria-label^="Back"]');
    expect(back).toHaveClass('onyx-player-optional-skip', 'custom-btn');
  });

  it('renders extra actions in the bar', () => {
    render(<VideoPlayer src="/clip.mp4" actions={<button>Cast</button>} />);
    expect(screen.getByRole('button', { name: 'Cast' })).toBeInTheDocument();
  });

  it('applies the aspect ratio', () => {
    render(<VideoPlayer src="/clip.mp4" aspectRatio="4/3" />);
    expect(player()).toHaveStyle({ aspectRatio: '4/3' });
  });

  it('forwards its ref to the video element', () => {
    const ref = React.createRef<HTMLVideoElement>();
    render(<VideoPlayer src="/clip.mp4" ref={ref} />);
    expect(ref.current?.tagName).toBe('VIDEO');
  });

  it('merges className and per-slot overrides', () => {
    const { container } = render(
      <VideoPlayer src="/clip.mp4" className="custom-x" classNames={{ video: 'custom-video' }} />
    );
    expect(player()).toHaveClass('custom-x');
    expect(container.querySelector('[data-slot="video"]')).toHaveClass('custom-video');
  });
});
