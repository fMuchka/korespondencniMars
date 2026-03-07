import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../../../test-utils';
import userEvent from '@testing-library/user-event';
import { IconButton } from '../IconButton/IconButton';

describe('IconButton', () => {
  it('renders with children icon', () => {
    render(<IconButton>⭐</IconButton>);
    expect(screen.getByRole('button', { name: /⭐/i })).toBeInTheDocument();
    expect(screen.getByText('⭐')).toBeInTheDocument();
  });

  it('renders with aria-label', () => {
    render(<IconButton aria-label="Favorite">❤️</IconButton>);
    expect(screen.getByRole('button', { name: /Favorite/i })).toBeInTheDocument();
  });

  it('renders with default color', () => {
    const { container } = render(<IconButton>Icon</IconButton>);
    const button = container.querySelector('button');
    expect(button?.className).toContain('iconButton--default');
  });

  it('renders with different colors', () => {
    const { rerender, container } = render(<IconButton color="primary">Icon</IconButton>);
    let button = container.querySelector('button');
    expect(button?.className).toContain('iconButton--primary');

    rerender(<IconButton color="error">Icon</IconButton>);
    button = container.querySelector('button');
    expect(button?.className).toContain('iconButton--error');

    rerender(<IconButton color="success">Icon</IconButton>);
    button = container.querySelector('button');
    expect(button?.className).toContain('iconButton--success');
  });

  it('renders with different sizes', () => {
    const { rerender, container } = render(<IconButton size="small">Icon</IconButton>);
    let button = container.querySelector('button');
    expect(button?.className).toContain('iconButton--small');

    rerender(<IconButton size="large">Icon</IconButton>);
    button = container.querySelector('button');
    expect(button?.className).toContain('iconButton--large');
  });

  it('renders disabled state', () => {
    const { container } = render(<IconButton disabled>Icon</IconButton>);
    const button = container.querySelector('button');
    expect(button).toBeDisabled();
    expect(button?.className).toContain('iconButton--disabled');
  });

  it('handles click when enabled', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<IconButton onClick={handleClick}>Icon</IconButton>);

    await user.click(screen.getByRole('button', { name: /icon/i }));
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('supports different button types', () => {
    const { rerender, container } = render(<IconButton type="submit">Submit</IconButton>);
    let button = container.querySelector('button');
    expect(button).toHaveAttribute('type', 'submit');

    rerender(<IconButton type="reset">Reset</IconButton>);
    button = container.querySelector('button');
    expect(button).toHaveAttribute('type', 'reset');
  });

  it('accepts custom className', () => {
    const { container } = render(<IconButton className="custom-icon-btn">Icon</IconButton>);
    const button = container.querySelector('button');
    expect(button).toHaveClass('custom-icon-btn');
  });

  it('accepts inline styles via sx prop', () => {
    const { container } = render(<IconButton sx={{ color: 'red' }}>Icon</IconButton>);
    const button = container.querySelector('button');
    expect(button).toBeInTheDocument();
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<IconButton ref={ref}>Icon</IconButton>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});
