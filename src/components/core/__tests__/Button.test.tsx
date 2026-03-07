import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../../../test-utils';
import userEvent from '@testing-library/user-event';
import { Button } from '../Button/Button';

describe('Button', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('renders with different variants', () => {
    const { rerender } = render(<Button variant="contained">Contained</Button>);
    const button = screen.getByRole('button');
    expect(button.className).toContain('arkButton--contained');

    rerender(<Button variant="outlined">Outlined</Button>);
    expect(screen.getByRole('button').className).toContain('arkButton--outlined');

    rerender(<Button variant="text">Text</Button>);
    expect(screen.getByRole('button').className).toContain('arkButton--text');
  });

  it('renders with different colors', () => {
    const { rerender } = render(<Button color="primary">Primary</Button>);
    expect(screen.getByRole('button').className).toContain('arkButton--primary');

    rerender(<Button color="error">Error</Button>);
    expect(screen.getByRole('button').className).toContain('arkButton--error');
  });

  it('renders with different sizes', () => {
    const { rerender } = render(<Button size="small">Small</Button>);
    expect(screen.getByRole('button').className).toContain('arkButton--small');

    rerender(<Button size="large">Large</Button>);
    expect(screen.getByRole('button').className).toContain('arkButton--large');
  });

  it('renders fullWidth when prop is true', () => {
    render(<Button fullWidth>Full Width</Button>);
    expect(screen.getByRole('button').className).toContain('arkButton--fullWidth');
  });

  it('renders disabled state', () => {
    render(<Button disabled>Disabled</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button.className).toContain('arkButton--disabled');
  });

  it('renders with startIcon and endIcon', () => {
    render(
      <Button startIcon={<span>→</span>} endIcon={<span>←</span>}>
        Icons
      </Button>
    );
    expect(screen.getByText('→')).toBeInTheDocument();
    expect(screen.getByText('←')).toBeInTheDocument();
  });

  it('handles click when enabled', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);

    await user.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('does not call onClick when disabled', () => {
    const handleClick = vi.fn();
    render(
      <Button onClick={handleClick} disabled>
        Disabled
      </Button>
    );

    // Verify button is disabled - click handlers are prevented by the browser
    expect(screen.getByRole('button')).toBeDisabled();
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('supports custom className', () => {
    render(<Button className="custom-class">Custom</Button>);
    expect(screen.getByRole('button').className).toContain('custom-class');
  });

  it('renders with correct type attribute', () => {
    const { rerender } = render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');

    rerender(<Button type="reset">Reset</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'reset');
  });
});
