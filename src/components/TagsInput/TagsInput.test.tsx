import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TagsInput } from './TagsInput';

const setup = (props: Record<string, unknown> = {}) => {
  const onTagsChange = vi.fn();
  const utils = render(<TagsInput onTagsChange={onTagsChange} {...props} />);
  return { ...utils, onTagsChange };
};

const field = () => screen.getByRole('textbox');
const type = (v: string) => fireEvent.change(field(), { target: { value: v } });

describe('TagsInput', () => {
  it('renders the tags it is given', () => {
    setup({ defaultTags: ['react', 'vue'] });
    expect(screen.getByText('react')).toBeInTheDocument();
    expect(screen.getByText('vue')).toBeInTheDocument();
  });

  it('adds a tag on Enter', () => {
    const { onTagsChange } = setup();
    type('svelte');
    fireEvent.keyDown(field(), { key: 'Enter' });
    expect(onTagsChange).toHaveBeenCalledWith(['svelte']);
    expect(field()).toHaveValue('');
  });

  it('adds a tag on comma', () => {
    const { onTagsChange } = setup();
    type('solid');
    fireEvent.keyDown(field(), { key: ',' });
    expect(onTagsChange).toHaveBeenCalledWith(['solid']);
  });

  it('trims whitespace', () => {
    const { onTagsChange } = setup();
    type('  spaced  ');
    fireEvent.keyDown(field(), { key: 'Enter' });
    expect(onTagsChange).toHaveBeenCalledWith(['spaced']);
  });

  it('ignores an empty or whitespace-only entry', () => {
    const { onTagsChange } = setup();
    type('   ');
    fireEvent.keyDown(field(), { key: 'Enter' });
    expect(onTagsChange).not.toHaveBeenCalled();
  });

  it('refuses a duplicate', () => {
    const { onTagsChange } = setup({ defaultTags: ['react'] });
    type('react');
    fireEvent.keyDown(field(), { key: 'Enter' });
    expect(onTagsChange).not.toHaveBeenCalled();
  });

  it('removes the last tag with Backspace on an empty field', () => {
    const { onTagsChange } = setup({ defaultTags: ['react', 'vue'] });
    fireEvent.keyDown(field(), { key: 'Backspace' });
    expect(onTagsChange).toHaveBeenCalledWith(['react']);
  });

  it('does not remove a tag when Backspace has text to delete', () => {
    const { onTagsChange } = setup({ defaultTags: ['react'] });
    type('abc');
    fireEvent.keyDown(field(), { key: 'Backspace' });
    expect(onTagsChange).not.toHaveBeenCalled();
  });

  it('commits a pending tag on blur', () => {
    const { onTagsChange } = setup();
    type('pending');
    fireEvent.blur(field());
    expect(onTagsChange).toHaveBeenCalledWith(['pending']);
  });

  it('removes a tag from its own button', () => {
    const { onTagsChange } = setup({ defaultTags: ['react', 'vue'] });
    const remove = screen.getAllByRole('button')[0];
    fireEvent.click(remove);
    expect(onTagsChange).toHaveBeenCalledWith(['vue']);
  });

  it('stops accepting tags at maxTags', () => {
    const { onTagsChange } = setup({ defaultTags: ['a', 'b'], maxTags: 2 });
    // the field is withdrawn once the cap is reached
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(onTagsChange).not.toHaveBeenCalled();
  });

  it('honours controlled tags', () => {
    const { onTagsChange } = setup({ tags: ['react'] });
    type('vue');
    fireEvent.keyDown(field(), { key: 'Enter' });
    expect(onTagsChange).toHaveBeenCalledWith(['react', 'vue']);
    // did not move itself
    expect(screen.queryByText('vue')).not.toBeInTheDocument();
  });
});
