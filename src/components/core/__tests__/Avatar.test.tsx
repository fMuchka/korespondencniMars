import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test-utils';
import { Avatar } from '../Avatar/Avatar';

describe('Avatar', () => {
  it('renders with circular variant by default', () => {
    const { container } = render(<Avatar>A</Avatar>);
    const avatar = container.querySelector('div');
    expect(avatar?.className).toContain('avatar--circular');
  });

  it('renders with different variants', () => {
    const { rerender, container } = render(<Avatar variant="rounded">A</Avatar>);
    let avatar = container.querySelector('div');
    expect(avatar?.className).toContain('avatar--rounded');

    rerender(<Avatar variant="square">B</Avatar>);
    avatar = container.querySelector('div');
    expect(avatar?.className).toContain('avatar--square');

    rerender(<Avatar variant="hexagonal">C</Avatar>);
    avatar = container.querySelector('div');
    expect(avatar?.className).toContain('avatar--hexagonal');
  });

  it('renders with image source', () => {
    render(<Avatar src="https://example.com/avatar.jpg" alt="User Avatar" />);
    const img = screen.getByRole('img', { name: /User Avatar/i });
    expect(img).toHaveAttribute('src', 'https://example.com/avatar.jpg');
  });

  it('renders children as fallback', () => {
    render(<Avatar>JD</Avatar>);
    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  it('shows fallback SVG when no src or children', () => {
    const { container } = render(<Avatar />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('shows fallback on image error', () => {
    const { container } = render(<Avatar src="https://broken-url.com/avatar.jpg">FB</Avatar>);
    const avatar = container.querySelector('div');
    expect(avatar).toBeInTheDocument();
  });

  it('accepts custom className', () => {
    const { container } = render(<Avatar className="custom-avatar">A</Avatar>);
    const avatar = container.querySelector('div');
    expect(avatar?.className).toContain('custom-avatar');
  });

  it('accepts inline styles via sx prop', () => {
    const { container } = render(<Avatar sx={{ width: 60, height: 60 }}>A</Avatar>);
    const avatar = container.querySelector('div');
    expect(avatar).toBeInTheDocument();
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Avatar ref={ref}>A</Avatar>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
