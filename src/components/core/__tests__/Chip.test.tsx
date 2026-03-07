import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../../../test-utils';
import userEvent from '@testing-library/user-event';
import { Chip } from '../Chip/Chip';

describe('Chip', () => {
  it('renders with label', () => {
    render(<Chip label="Test Chip" />);
    expect(screen.getByText('Test Chip')).toBeInTheDocument();
  });

  it('renders with different colors', () => {
    const { rerender } = render(<Chip label="Primary" color="primary" />);
    let chip = screen.getByText('Primary').closest('div');
    expect(chip?.className).toContain('chip--primary');

    rerender(<Chip label="Error" color="error" />);
    chip = screen.getByText('Error').closest('div');
    expect(chip?.className).toContain('chip--error');

    rerender(<Chip label="Success" color="success" />);
    chip = screen.getByText('Success').closest('div');
    expect(chip?.className).toContain('chip--success');
  });

  it('renders with different sizes', () => {
    const { rerender } = render(<Chip label="Small" size="small" />);
    let chip = screen.getByText('Small').closest('div');
    expect(chip?.className).toContain('chip--small');

    rerender(<Chip label="Medium" size="medium" />);
    chip = screen.getByText('Medium').closest('div');
    expect(chip?.className).toContain('chip--medium');
  });

  it('renders with filled and outlined variants', () => {
    const { rerender } = render(<Chip label="Filled" variant="filled" />);
    let chip = screen.getByText('Filled').closest('div');
    expect(chip?.className).toContain('chip--filled');

    rerender(<Chip label="Outlined" variant="outlined" />);
    chip = screen.getByText('Outlined').closest('div');
    expect(chip?.className).toContain('chip--outlined');
  });

  it('renders delete button when onDelete is provided', () => {
    render(<Chip label="Deletable" onDelete={() => {}} />);
    expect(screen.getByLabelText('Delete')).toBeInTheDocument();
  });

  it('does not render delete button when onDelete is not provided', () => {
    render(<Chip label="Not Deletable" />);
    expect(screen.queryByLabelText('Delete')).not.toBeInTheDocument();
  });

  it('calls onDelete when delete button is clicked', async () => {
    const user = userEvent.setup();
    const handleDelete = vi.fn();
    render(<Chip label="Delete Me" onDelete={handleDelete} />);

    const deleteButton = screen.getByLabelText('Delete');
    await user.click(deleteButton);
    expect(handleDelete).toHaveBeenCalledOnce();
  });

  it('does not show delete button when disabled', () => {
    render(<Chip label="Disabled" onDelete={() => {}} disabled />);
    expect(screen.queryByLabelText('Delete')).not.toBeInTheDocument();
  });

  it('renders with icon', () => {
    render(<Chip label="With Icon" icon={<span>⭐</span>} />);
    expect(screen.getByText('⭐')).toBeInTheDocument();
  });

  it('renders with custom delete icon', () => {
    render(<Chip label="Custom Delete" onDelete={() => {}} deleteIcon={<span>🗑️</span>} />);
    expect(screen.getByText('🗑️')).toBeInTheDocument();
  });

  it('applies disabled styling', () => {
    render(<Chip label="Disabled" disabled />);
    const chip = screen.getByText('Disabled').closest('div');
    expect(chip?.className).toContain('chip--disabled');
  });

  it('accepts custom className', () => {
    render(<Chip label="Custom" className="custom-chip" />);
    const chip = screen.getByText('Custom').closest('div');
    expect(chip?.className).toContain('custom-chip');
  });

  it('accepts inline styles via sx prop', () => {
    render(<Chip label="Styled" sx={{ padding: '10px' }} />);
    const chip = screen.getByText('Styled').closest('div');
    expect(chip).toHaveStyle({ padding: '10px' });
  });

  it('renders with default color when not specified', () => {
    render(<Chip label="Default" />);
    const chip = screen.getByText('Default').closest('div');
    expect(chip?.className).toContain('chip--default');
  });

  it('combines multiple props correctly', () => {
    render(
      <Chip
        label="Complex"
        color="success"
        size="small"
        variant="outlined"
        onDelete={() => {}}
        icon={<span>✓</span>}
      />
    );
    const chip = screen.getByText('Complex').closest('div');
    expect(chip?.className).toContain('chip--success');
    expect(chip?.className).toContain('chip--small');
    expect(chip?.className).toContain('chip--outlined');
    // Verify delete button is rendered when onDelete is provided
    expect(screen.getByLabelText('Delete')).toBeInTheDocument();
    expect(screen.getByText('✓')).toBeInTheDocument();
  });
});
