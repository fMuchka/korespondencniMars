import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test-utils';
import { Container } from '../Container/Container';

describe('Container', () => {
  it('renders with children', () => {
    render(<Container>Container content</Container>);
    expect(screen.getByText('Container content')).toBeInTheDocument();
  });

  it('renders with default maxWidth lg', () => {
    render(<Container data-testid="container">Content</Container>);
    const container = screen.getByTestId('container');
    expect(container.className).toContain('arkContainer--maxWidth-lg');
  });

  it('renders with different maxWidth values', () => {
    const { rerender } = render(
      <Container maxWidth="xs" data-testid="container">
        XS
      </Container>
    );
    let container = screen.getByTestId('container');
    expect(container.className).toContain('arkContainer--maxWidth-xs');

    rerender(
      <Container maxWidth="md" data-testid="container">
        MD
      </Container>
    );
    container = screen.getByTestId('container');
    expect(container.className).toContain('arkContainer--maxWidth-md');

    rerender(
      <Container maxWidth="xl" data-testid="container">
        XL
      </Container>
    );
    container = screen.getByTestId('container');
    expect(container.className).toContain('arkContainer--maxWidth-xl');
  });

  it('renders with disableGutters', () => {
    render(
      <Container disableGutters data-testid="container">
        No gutters
      </Container>
    );
    expect(screen.getByTestId('container').className).toContain('arkContainer--disableGutters');
  });

  it('renders with fixed positioning', () => {
    render(
      <Container fixed data-testid="container">
        Fixed
      </Container>
    );
    expect(screen.getByTestId('container').className).toContain('arkContainer--fixed');
  });

  it('accepts custom className', () => {
    render(
      <Container className="custom-container" data-testid="container">
        Custom
      </Container>
    );
    expect(screen.getByTestId('container')).toHaveClass('custom-container');
  });

  it('accepts inline styles via sx prop', () => {
    render(
      <Container sx={{ padding: 16 }} data-testid="container">
        Styled
      </Container>
    );
    expect(screen.getByTestId('container')).toBeInTheDocument();
  });

  it('combines multiple props', () => {
    render(
      <Container maxWidth="sm" fixed disableGutters data-testid="container">
        Combined
      </Container>
    );
    const container = screen.getByTestId('container');
    expect(container.className).toContain('arkContainer--maxWidth-sm');
    expect(container.className).toContain('arkContainer--fixed');
    expect(container.className).toContain('arkContainer--disableGutters');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Container ref={ref}>Ref</Container>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
