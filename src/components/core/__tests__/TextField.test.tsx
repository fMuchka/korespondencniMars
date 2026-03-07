import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../../../test-utils';
import userEvent from '@testing-library/user-event';
import { TextField } from '../TextField/TextField';

describe('TextField', () => {
  it('renders input field', () => {
    render(<TextField />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders with label', () => {
    render(<TextField label="Username" />);
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
  });

  it('renders with required asterisk', () => {
    render(<TextField label="Email" required />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('renders with placeholder', () => {
    render(<TextField placeholder="Enter text" />);
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });

  it('renders with different input types', () => {
    const { rerender, container } = render(<TextField type="email" />);
    let input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.type).toBe('email');

    rerender(<TextField type="password" />);
    input = container.querySelector('input') as HTMLInputElement;
    expect(input.type).toBe('password');
  });

  it('renders with value', () => {
    render(<TextField value="Test Value" />);
    expect(screen.getByDisplayValue('Test Value')).toBeInTheDocument();
  });

  it('renders disabled state', () => {
    render(<TextField disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('renders error state', () => {
    const { container } = render(<TextField error />);
    const wrapper = container.querySelector('div');
    expect(wrapper?.className).toContain('textField--error');
  });

  it('renders with helper text', () => {
    render(<TextField helperText="This field is required" />);
    expect(screen.getByText('This field is required')).toBeInTheDocument();
  });

  it('renders with different sizes', () => {
    const { rerender, container } = render(<TextField size="small" />);
    let wrapper = container.querySelector('div');
    expect(wrapper?.className).toContain('textField--small');

    rerender(<TextField size="medium" />);
    wrapper = container.querySelector('div');
    expect(wrapper?.className).toContain('textField--medium');
  });

  it('renders fullWidth', () => {
    const { container } = render(<TextField fullWidth />);
    const wrapper = container.querySelector('div');
    expect(wrapper?.className).toContain('textField--fullWidth');
  });

  it('handles onChange event', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<TextField onChange={handleChange} />);

    const input = screen.getByRole('textbox');
    await user.type(input, 'Hello');
    expect(handleChange).toHaveBeenCalled();
  });

  it('handles onBlur event', async () => {
    const user = userEvent.setup();
    const handleBlur = vi.fn();
    render(<TextField onBlur={handleBlur} />);

    const input = screen.getByRole('textbox');
    await user.click(input);
    await user.tab();
    expect(handleBlur).toHaveBeenCalled();
  });

  it('renders with autoFocus', () => {
    render(<TextField autoFocus />);
    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('renders with start adornment', () => {
    render(<TextField InputProps={{ startAdornment: <span>$</span> }} />);
    expect(screen.getByText('$')).toBeInTheDocument();
  });

  it('renders with end adornment', () => {
    render(<TextField InputProps={{ endAdornment: <span>kg</span> }} />);
    expect(screen.getByText('kg')).toBeInTheDocument();
  });

  it('renders readonly input', () => {
    render(<TextField value="Readonly" InputProps={{ readOnly: true }} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.readOnly).toBe(true);
  });

  it('accepts custom className', () => {
    const { container } = render(<TextField className="custom-field" />);
    const wrapper = container.querySelector('div.custom-field');
    expect(wrapper).toBeInTheDocument();
  });

  it('accepts inline styles via sx prop', () => {
    render(<TextField sx={{ padding: 8 }} />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<TextField ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it('combines multiple props', () => {
    render(
      <TextField
        label="Email"
        type="email"
        placeholder="Enter email"
        required
        fullWidth
        size="small"
      />
    );
    expect(screen.getByLabelText(/Email/)).toBeInTheDocument();
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.type).toBe('email');
    expect(input.placeholder).toBe('Enter email');
    expect(input.required).toBe(true);
  });
});
