import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from './Resizable';

function Two({ onLayout }: { onLayout?: (s: number[]) => void } = {}) {
  return (
    <ResizablePanelGroup onLayout={onLayout}>
      <ResizablePanel defaultSize={30} minSize={10}>
        Sidebar
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={70} minSize={10}>
        Content
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

const handle = () => screen.getByRole('separator');
const sizes = (c: HTMLElement) =>
  [...c.querySelectorAll('[data-slot="panel"]')].map((p) =>
    Number(/([\d.]+)%/.exec((p as HTMLElement).style.flex)?.[1])
  );

describe('Resizable', () => {
  it('lays panels out at their default sizes', () => {
    const { container } = render(<Two />);
    expect(sizes(container)).toEqual([30, 70]);
  });

  it('splits evenly when no defaults are given', () => {
    const { container } = render(
      <ResizablePanelGroup>
        <ResizablePanel>a</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel>b</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel>c</ResizablePanel>
      </ResizablePanelGroup>
    );
    expect(sizes(container).map(Math.round)).toEqual([33, 33, 33]);
  });

  it('exposes the handle as a separator with a live value', () => {
    render(<Two />);
    expect(handle()).toHaveAttribute('role', 'separator');
    expect(handle()).toHaveAttribute('aria-valuenow', '30');
    expect(handle()).toHaveAttribute('aria-valuemin', '10');
    expect(handle()).toHaveAttribute('tabindex', '0');
  });

  it('resizes with the arrow keys', () => {
    const { container } = render(<Two />);
    fireEvent.keyDown(handle(), { key: 'ArrowRight' });
    expect(sizes(container)).toEqual([35, 65]);

    fireEvent.keyDown(handle(), { key: 'ArrowLeft' });
    expect(sizes(container)).toEqual([30, 70]);
  });

  it('honours keyboardStep', () => {
    const { container } = render(
      <ResizablePanelGroup keyboardStep={20}>
        <ResizablePanel defaultSize={50}>a</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={50}>b</ResizablePanel>
      </ResizablePanelGroup>
    );
    fireEvent.keyDown(handle(), { key: 'ArrowRight' });
    expect(sizes(container)).toEqual([70, 30]);
  });

  it('clamps at the panel minimum', () => {
    const { container } = render(<Two />);
    fireEvent.keyDown(handle(), { key: 'Home' });
    expect(sizes(container)).toEqual([10, 90]);
  });

  it('clamps at the neighbour minimum', () => {
    const { container } = render(<Two />);
    fireEvent.keyDown(handle(), { key: 'End' });
    expect(sizes(container)).toEqual([90, 10]);
  });

  it('respects maxSize', () => {
    const { container } = render(
      <ResizablePanelGroup>
        <ResizablePanel defaultSize={50} maxSize={60}>a</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={50}>b</ResizablePanel>
      </ResizablePanelGroup>
    );
    fireEvent.keyDown(handle(), { key: 'End' });
    expect(sizes(container)).toEqual([60, 40]);
  });

  it('always preserves the total', () => {
    const { container } = render(<Two />);
    for (const key of ['ArrowRight', 'ArrowRight', 'Home', 'End', 'ArrowLeft']) {
      fireEvent.keyDown(handle(), { key });
      expect(sizes(container).reduce((a, b) => a + b, 0)).toBeCloseTo(100, 5);
    }
  });

  it('resets on Enter and on double click', () => {
    const { container } = render(<Two />);
    fireEvent.keyDown(handle(), { key: 'End' });
    expect(sizes(container)).not.toEqual([30, 70]);

    fireEvent.keyDown(handle(), { key: 'Enter' });
    expect(sizes(container)).toEqual([30, 70]);

    fireEvent.keyDown(handle(), { key: 'End' });
    fireEvent.doubleClick(handle());
    expect(sizes(container)).toEqual([30, 70]);
  });

  it('reports the layout', () => {
    const onLayout = vi.fn();
    render(<Two onLayout={onLayout} />);
    fireEvent.keyDown(handle(), { key: 'ArrowRight' });
    expect(onLayout).toHaveBeenCalledWith([35, 65]);
  });

  it('uses the vertical axis when told to', () => {
    render(
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel defaultSize={50}>a</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={50}>b</ResizablePanel>
      </ResizablePanelGroup>
    );
    // a vertical group stacks, so its separator divides horizontally
    expect(handle()).toHaveAttribute('aria-orientation', 'horizontal');
  });

  it('drives the vertical group with up and down', () => {
    const { container } = render(
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel defaultSize={50}>a</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={50}>b</ResizablePanel>
      </ResizablePanelGroup>
    );
    fireEvent.keyDown(handle(), { key: 'ArrowDown' });
    expect(sizes(container)).toEqual([55, 45]);
  });

  // It rendered bg-veil-surface-elevated, which is #FFFFFF in light mode.
  it('does not colour the seam or grip with a surface token', () => {
    const { container } = render(<Two />);
    const h = container.querySelector('[data-slot="handle"]')!;
    const grip = container.querySelector('[data-slot="grip"]')!;
    expect(h.className).not.toMatch(/bg-veil-surface/);
    expect(grip.className).not.toMatch(/bg-veil-surface/);
  });

  // The grip is a flex child of a 1px handle and collapses without shrink-0.
  it('keeps the grip from being squeezed flat', () => {
    const { container } = render(<Two />);
    expect(container.querySelector('[data-slot="grip"]')!.className).toMatch(/shrink-0/);
  });

  it('gives each part its own slot name', () => {
    const { container } = render(<Two />);
    expect(container.querySelector('[data-slot="group"]')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-slot="panel"]')).toHaveLength(2);
    expect(container.querySelector('[data-slot="handle"]')).toBeInTheDocument();
  });

  it('constrains only the axis being resized', () => {
    const { container } = render(<Two />);
    const panel = container.querySelector('[data-slot="panel"]') as HTMLElement;
    // horizontal group: minHeight must not be set
    expect(panel.style.minHeight).toBe('');
  });
});
