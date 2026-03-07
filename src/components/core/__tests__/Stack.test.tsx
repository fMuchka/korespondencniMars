import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test-utils';
import { Stack } from '../Stack/Stack';

describe('Stack', () => {
  it('renders children in column direction by default', () => {
    render(
      <Stack data-testid="stack">
        <div>Item 1</div>
        <div>Item 2</div>
      </Stack>
    );
    const stack = screen.getByTestId('stack');
    expect(stack).toHaveStyle({ flexDirection: 'column' });
    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it('renders with row direction', () => {
    render(
      <Stack direction="row" data-testid="stack">
        <div>Item 1</div>
        <div>Item 2</div>
      </Stack>
    );
    expect(screen.getByTestId('stack')).toHaveStyle({ flexDirection: 'row' });
  });

  it('renders with different directions', () => {
    const { rerender } = render(
      <Stack direction="column-reverse" data-testid="stack">
        Item
      </Stack>
    );
    expect(screen.getByTestId('stack')).toHaveStyle({ flexDirection: 'column-reverse' });

    rerender(
      <Stack direction="row-reverse" data-testid="stack">
        Item
      </Stack>
    );
    expect(screen.getByTestId('stack')).toHaveStyle({ flexDirection: 'row-reverse' });
  });

  it('applies spacing as gap', () => {
    render(
      <Stack spacing={3} data-testid="stack">
        <div>Item 1</div>
        <div>Item 2</div>
      </Stack>
    );
    expect(screen.getByTestId('stack')).toHaveStyle({ gap: '24px' });
  });

  it('applies custom spacing as string', () => {
    render(
      <Stack spacing="16px" data-testid="stack">
        <div>Item 1</div>
        <div>Item 2</div>
      </Stack>
    );
    expect(screen.getByTestId('stack')).toHaveStyle({ gap: '16px' });
  });

  it('renders with divider', () => {
    render(
      <Stack divider={<hr data-testid="divider" />} data-testid="stack">
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </Stack>
    );
    const dividers = screen.getAllByTestId('divider');
    expect(dividers).toHaveLength(2);
  });

  it('handles single child with divider', () => {
    render(
      <Stack divider={<hr data-testid="divider" />} data-testid="stack">
        <div>Single Item</div>
      </Stack>
    );
    expect(screen.queryByTestId('divider')).not.toBeInTheDocument();
  });

  it('accepts custom className', () => {
    render(
      <Stack className="custom-stack" data-testid="stack">
        <div>Item</div>
      </Stack>
    );
    expect(screen.getByTestId('stack')).toHaveClass('custom-stack');
  });

  it('accepts inline styles via sx prop', () => {
    render(
      <Stack sx={{ padding: 8 }} data-testid="stack">
        <div>Item</div>
      </Stack>
    );
    expect(screen.getByTestId('stack')).toBeInTheDocument();
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Stack ref={ref}>Item</Stack>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
