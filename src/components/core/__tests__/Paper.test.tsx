import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test-utils';
import { Paper } from '../Paper/Paper';

describe('Paper', () => {
  it('renders with default elevation variant', () => {
    const { container } = render(<Paper>Content</Paper>);
    const paper = container.querySelector('div');
    expect(paper?.className).toContain('arkPaper');
  });

  it('renders with outlined variant', () => {
    const { container } = render(<Paper variant="outlined">Outlined</Paper>);
    const paper = container.querySelector('div');
    expect(paper?.className).toContain('outlined');
  });

  it('renders with different elevation levels', () => {
    const { rerender, container } = render(<Paper elevation={0}>E0</Paper>);
    let paper = container.querySelector('div');
    expect(paper).toBeInTheDocument();

    rerender(<Paper elevation={8}>E8</Paper>);
    paper = container.querySelector('div');
    expect(paper).toBeInTheDocument();

    rerender(<Paper elevation={16}>E16</Paper>);
    paper = container.querySelector('div');
    expect(paper).toBeInTheDocument();
  });

  it('renders with square variant', () => {
    const { container } = render(<Paper square>Square</Paper>);
    const paper = container.querySelector('div');
    expect(paper?.className).toContain('square');
  });

  it('renders children', () => {
    render(
      <Paper>
        <h2>Title</h2>
        <p>Content</p>
      </Paper>
    );
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('accepts custom className', () => {
    const { container } = render(<Paper className="custom-paper">Custom</Paper>);
    const paper = container.querySelector('div');
    expect(paper).toHaveClass('custom-paper');
  });

  it('accepts inline styles via sx prop', () => {
    const { container } = render(<Paper sx={{ padding: 16 }}>Styled</Paper>);
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('combines elevation and outlined variant', () => {
    const { container } = render(
      <Paper variant="outlined" elevation={2}>
        Combined
      </Paper>
    );
    const paper = container.querySelector('div');
    expect(paper?.className).toContain('outlined');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Paper ref={ref}>Ref</Paper>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
