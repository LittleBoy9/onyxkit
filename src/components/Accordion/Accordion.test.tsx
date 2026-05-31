import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './Accordion';

describe('Accordion', () => {
  it('renders collapsed by default', () => {
    render(
      <Accordion>
        <AccordionItem value="item1">
          <AccordionTrigger>Title</AccordionTrigger>
          <AccordionContent>Content</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    expect(screen.getByText('Title')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });

  it('expands when clicking trigger', () => {
    render(
      <Accordion>
        <AccordionItem value="item1">
          <AccordionTrigger>Title</AccordionTrigger>
          <AccordionContent>Content</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    fireEvent.click(screen.getByText('Title'));
    expect(screen.getByText('Title')).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('calls onValueChange when expanding', () => {
    const handleChange = vi.fn();
    render(
      <Accordion onValueChange={handleChange}>
        <AccordionItem value="item1">
          <AccordionTrigger>Title</AccordionTrigger>
          <AccordionContent>Content</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    fireEvent.click(screen.getByText('Title'));
    expect(handleChange).toHaveBeenCalled();
  });
});
