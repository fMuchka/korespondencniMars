import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test-utils';
import { InputAdornment } from '../InputAdornment/InputAdornment';

describe('InputAdornment', () => {
  it('renders with children', () => {
    render(<InputAdornment>$</InputAdornment>);
    expect(screen.getByText('$')).toBeInTheDocument();
  });

  it('renders with start position by default', () => {
    const { container } = render(<InputAdornment>Start</InputAdornment>);
    const adornment = container.querySelector('div');
    expect(adornment?.className).toContain('inputAdornment--start');
  });

  it('renders with end position', () => {
    const { container } = render(<InputAdornment position="end">End</InputAdornment>);
    const adornment = container.querySelector('div');
    expect(adornment?.className).toContain('inputAdornment--end');
  });

  it('renders with icon', () => {
    render(
      <InputAdornment>
        <span>🔒</span>
      </InputAdornment>
    );
    expect(screen.getByText('🔒')).toBeInTheDocument();
  });

  it('renders with text content', () => {
    render(
      <InputAdornment position="end" data-testid="adornment">
        kg
      </InputAdornment>
    );
    expect(screen.getByText('kg')).toBeInTheDocument();
  });

  it('accepts custom className', () => {
    const { container } = render(
      <InputAdornment className="custom-adornment">Custom</InputAdornment>
    );
    expect(container.querySelector('div.custom-adornment')).toBeInTheDocument();
  });

  it('renders with complex children', () => {
    render(
      <InputAdornment>
        <button type="button">Clear</button>
      </InputAdornment>
    );
    expect(screen.getByRole('button', { name: /Clear/i })).toBeInTheDocument();
  });

  it('combines position and className classes', () => {
    const { container } = render(
      <InputAdornment position="end" className="extra-class">
        Content
      </InputAdornment>
    );
    const adornment = container.querySelector('div');
    expect(adornment?.className).toContain('inputAdornment--end');
    expect(adornment?.className).toContain('extra-class');
  });
});
