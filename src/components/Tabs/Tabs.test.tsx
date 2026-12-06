import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './Tabs';

describe('Tabs', () => {
  it('renders tabs and shows default content', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>
    );
    expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.queryByText('Content 2')).not.toBeInTheDocument();
  });

  it('switches content when clicking a tab', () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>
    );
    fireEvent.click(screen.getByRole('tab', { name: 'Tab 2' }));
    expect(screen.getByRole('tab', { name: 'Tab 2' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Content 2')).toBeInTheDocument();
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
  });

  it('calls onValueChange when switching tabs', () => {
    const handleChange = vi.fn();
    render(
      <Tabs defaultValue="tab1" onValueChange={handleChange}>
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>
    );
    fireEvent.click(screen.getByRole('tab', { name: 'Tab 2' }));
    expect(handleChange).toHaveBeenCalledWith('tab2');
  });
});

function renderTabs(props: { orientation?: 'horizontal' | 'vertical'; disabledSecond?: boolean } = {}) {
  return render(
    <Tabs defaultValue="one" orientation={props.orientation}>
      <TabsList aria-label="Sections">
        <TabsTrigger value="one">One</TabsTrigger>
        <TabsTrigger value="two" disabled={props.disabledSecond}>Two</TabsTrigger>
        <TabsTrigger value="three">Three</TabsTrigger>
      </TabsList>
      <TabsContent value="one">Panel one</TabsContent>
      <TabsContent value="two">Panel two</TabsContent>
      <TabsContent value="three">Panel three</TabsContent>
    </Tabs>
  );
}

describe('Tabs accessibility', () => {
  it('links the selected tab and its panel both ways', () => {
    renderTabs();
    const tab = screen.getByRole('tab', { name: 'One' });
    const panel = screen.getByRole('tabpanel', { name: 'One' });
    expect(tab).toHaveAttribute('aria-controls', panel.id);
    expect(panel).toHaveAttribute('aria-labelledby', tab.id);
    expect(panel).toHaveTextContent('Panel one');
  });

  it('only points aria-controls at a panel that is rendered', () => {
    renderTabs();
    for (const tab of screen.getAllByRole('tab')) {
      const controls = tab.getAttribute('aria-controls');
      if (tab.getAttribute('aria-selected') === 'true') expect(document.getElementById(controls!)).not.toBeNull();
      else expect(controls).toBeNull();
    }
  });

  it('keeps the wiring after switching tabs', () => {
    renderTabs();
    fireEvent.click(screen.getByRole('tab', { name: 'Three' }));
    const tab = screen.getByRole('tab', { name: 'Three' });
    const panel = screen.getByRole('tabpanel', { name: 'Three' });
    expect(tab).toHaveAttribute('aria-controls', panel.id);
  });

  it('gives separate Tabs instances distinct ids', () => {
    render(
      <>
        <Tabs defaultValue="a">
          <TabsList><TabsTrigger value="a">First A</TabsTrigger></TabsList>
          <TabsContent value="a">A1</TabsContent>
        </Tabs>
        <Tabs defaultValue="a">
          <TabsList><TabsTrigger value="a">Second A</TabsTrigger></TabsList>
          <TabsContent value="a">A2</TabsContent>
        </Tabs>
      </>
    );
    expect(screen.getByRole('tabpanel', { name: 'First A' })).toHaveTextContent('A1');
    expect(screen.getByRole('tabpanel', { name: 'Second A' })).toHaveTextContent('A2');
  });

  it('makes ids from values containing spaces valid idrefs', () => {
    render(
      <Tabs defaultValue="team members">
        <TabsList><TabsTrigger value="team members">Team</TabsTrigger></TabsList>
        <TabsContent value="team members">Members</TabsContent>
      </Tabs>
    );
    const panel = screen.getByRole('tabpanel', { name: 'Team' });
    expect(panel.id).not.toMatch(/\s/);
  });

  it('uses a roving tabindex', () => {
    renderTabs();
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('tabindex', '-1');
    expect(screen.getByRole('tab', { name: 'Three' })).toHaveAttribute('tabindex', '-1');
  });

  it('keeps every tab reachable when nothing is selected', () => {
    render(
      <Tabs>
        <TabsList>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
        </TabsList>
      </Tabs>
    );
    for (const tab of screen.getAllByRole('tab')) expect(tab).toHaveAttribute('tabindex', '0');
  });

  it('moves and activates with the arrow keys, wrapping at the ends', () => {
    renderTabs();
    const one = screen.getByRole('tab', { name: 'One' });
    one.focus();
    fireEvent.keyDown(one, { key: 'ArrowRight' });
    const two = screen.getByRole('tab', { name: 'Two' });
    expect(two).toHaveFocus();
    expect(two).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Panel two');

    fireEvent.keyDown(two, { key: 'ArrowLeft' });
    fireEvent.keyDown(one, { key: 'ArrowLeft' });
    expect(screen.getByRole('tab', { name: 'Three' })).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Panel three');
  });

  it('supports Home and End', () => {
    renderTabs();
    const one = screen.getByRole('tab', { name: 'One' });
    one.focus();
    fireEvent.keyDown(one, { key: 'End' });
    const three = screen.getByRole('tab', { name: 'Three' });
    expect(three).toHaveFocus();
    fireEvent.keyDown(three, { key: 'Home' });
    expect(one).toHaveFocus();
    expect(one).toHaveAttribute('aria-selected', 'true');
  });

  it('skips disabled tabs', () => {
    renderTabs({ disabledSecond: true });
    const one = screen.getByRole('tab', { name: 'One' });
    one.focus();
    fireEvent.keyDown(one, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Three' })).toHaveFocus();
  });

  it('uses Up/Down when vertical and sets aria-orientation', () => {
    renderTabs({ orientation: 'vertical' });
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');
    const one = screen.getByRole('tab', { name: 'One' });
    one.focus();
    fireEvent.keyDown(one, { key: 'ArrowRight' });
    expect(one).toHaveFocus();
    fireEvent.keyDown(one, { key: 'ArrowDown' });
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveFocus();
  });

  it('still calls a consumer onKeyDown on the list', () => {
    const onKeyDown = vi.fn();
    render(
      <Tabs defaultValue="a">
        <TabsList onKeyDown={onKeyDown}>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
        </TabsList>
      </Tabs>
    );
    fireEvent.keyDown(screen.getByRole('tab', { name: 'A' }), { key: 'ArrowRight' });
    expect(onKeyDown).toHaveBeenCalled();
    expect(screen.getByRole('tab', { name: 'B' })).toHaveAttribute('aria-selected', 'true');
  });
});
