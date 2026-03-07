import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../../../test-utils';
import userEvent from '@testing-library/user-event';
import { Alert } from '../Alert/Alert';

describe('Alert', () => {
  it('renders with default severity (info)', () => {
    render(<Alert>This is an info alert</Alert>);
    const alert = screen.getByRole('alert');
    expect(alert).toBeInTheDocument();
    expect(alert.className).toContain('alert--info');
  });

  it('renders with error severity', () => {
    render(<Alert severity="error">This is an error</Alert>);
    const alert = screen.getByRole('alert');
    expect(alert.className).toContain('alert--error');
  });

  it('renders with warning severity', () => {
    render(<Alert severity="warning">This is a warning</Alert>);
    const alert = screen.getByRole('alert');
    expect(alert.className).toContain('alert--warning');
  });

  it('renders with success severity', () => {
    render(<Alert severity="success">This is a success message</Alert>);
    const alert = screen.getByRole('alert');
    expect(alert.className).toContain('alert--success');
  });

  it('displays children content', () => {
    render(
      <Alert>
        Important <strong>information</strong>
      </Alert>
    );
    expect(screen.getByText('Important')).toBeInTheDocument();
    expect(screen.getByText('information')).toBeInTheDocument();
  });

  it('renders close button when onClose is provided', () => {
    render(<Alert onClose={() => {}}>Dismissible alert</Alert>);
    expect(screen.getByLabelText('Close')).toBeInTheDocument();
  });

  it('does not render close button when onClose is not provided', () => {
    render(<Alert>Non-dismissible alert</Alert>);
    expect(screen.queryByLabelText('Close')).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    render(<Alert onClose={handleClose}>Dismissible</Alert>);

    const closeButton = screen.getByLabelText('Close');
    await user.click(closeButton);
    expect(handleClose).toHaveBeenCalledOnce();
  });

  it('accepts custom className', () => {
    render(<Alert className="custom-alert">Custom styled</Alert>);
    const alert = screen.getByRole('alert');
    expect(alert.className).toContain('custom-alert');
  });

  it('accepts inline styles via sx prop', () => {
    render(<Alert sx={{ padding: '20px' }}>Styled alert</Alert>);
    const alert = screen.getByRole('alert');
    expect(alert).toHaveStyle({ padding: '20px' });
  });

  it('renders icon for each severity', () => {
    const { rerender } = render(<Alert severity="error">Error</Alert>);
    let alert = screen.getByRole('alert');
    let icon = alert.querySelector('[class*="alert__icon"]');
    expect(icon).toBeInTheDocument();

    rerender(<Alert severity="warning">Warning</Alert>);
    alert = screen.getByRole('alert');
    icon = alert.querySelector('[class*="alert__icon"]');
    expect(icon).toBeInTheDocument();
  });

  it('has correct role for accessibility', () => {
    render(<Alert>Important</Alert>);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});
