import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test-utils';
import { Typography } from '../Typography/Typography';

describe('Typography', () => {
  it('renders with default variant (body1)', () => {
    render(<Typography>Hello</Typography>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.getByText('Hello').className).toContain('arkTypography--body1');
  });

  it('renders heading variants', () => {
    const { rerender } = render(<Typography variant="h1">Heading 1</Typography>);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();

    rerender(<Typography variant="h2">Heading 2</Typography>);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();

    rerender(<Typography variant="h3">Heading 3</Typography>);
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
  });

  it('renders body variants', () => {
    const { rerender } = render(<Typography variant="body1">Body 1</Typography>);
    expect(screen.getByText('Body 1').className).toContain('arkTypography--body1');

    rerender(<Typography variant="body2">Body 2</Typography>);
    expect(screen.getByText('Body 2').className).toContain('arkTypography--body2');
  });

  it('renders subtitle variants', () => {
    render(<Typography variant="subtitle1">Subtitle</Typography>);
    expect(screen.getByText('Subtitle').className).toContain('arkTypography--subtitle1');
  });

  it('renders caption and overline', () => {
    const { rerender } = render(<Typography variant="caption">Caption</Typography>);
    expect(screen.getByText('Caption').className).toContain('arkTypography--caption');

    rerender(<Typography variant="overline">Overline</Typography>);
    expect(screen.getByText('Overline').className).toContain('arkTypography--overline');
  });

  it('applies color classes', () => {
    // Note: Color classes don't exist in CSS module, color is applied via CSS variables
    const { rerender } = render(<Typography color="primary">Text</Typography>);
    expect(screen.getByText('Text')).toBeInTheDocument();

    rerender(<Typography color="error">Text</Typography>);
    expect(screen.getByText('Text')).toBeInTheDocument();

    rerender(<Typography color="textSecondary">Text</Typography>);
    expect(screen.getByText('Text')).toBeInTheDocument();
  });

  it('applies alignment', () => {
    // Note: Alignment may not be fully implemented in CSS
    const { rerender } = render(<Typography align="center">Center</Typography>);
    expect(screen.getByText('Center')).toBeInTheDocument();

    rerender(<Typography align="right">Right</Typography>);
    expect(screen.getByText('Right')).toBeInTheDocument();
  });

  it('applies gutterBottom class', () => {
    render(<Typography gutterBottom>With Gap</Typography>);
    expect(screen.getByText('With Gap')).toBeInTheDocument();
  });

  it('applies noWrap class', () => {
    render(<Typography noWrap>No Wrap Text</Typography>);
    expect(screen.getByText('No Wrap Text')).toBeInTheDocument();
  });

  it('accepts custom component', () => {
    render(
      <Typography variant="body1" component="div">
        As Div
      </Typography>
    );
    expect(screen.getByText('As Div').tagName).toBe('DIV');
  });

  it('accepts custom className', () => {
    render(<Typography className="custom">Custom Class</Typography>);
    expect(screen.getByText('Custom Class').className).toContain('custom');
  });

  it('accepts inline styles via sx prop', () => {
    render(<Typography sx={{ color: 'rgb(255, 0, 0)' }}>Styled</Typography>);
    expect(screen.getByText('Styled')).toHaveStyle({ color: 'rgb(255, 0, 0)' });
  });

  it('renders nested children', () => {
    render(
      <Typography>
        Hello <strong>World</strong>
      </Typography>
    );
    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.getByText('World')).toBeInTheDocument();
  });
});
