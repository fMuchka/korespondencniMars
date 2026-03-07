import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test-utils';
import { AppBar } from '../AppBar/AppBar';

describe('AppBar', () => {
  it('renders with children', () => {
    render(
      <AppBar>
        <h1>My App</h1>
      </AppBar>
    );
    expect(screen.getByText('My App')).toBeInTheDocument();
  });

  it('renders as header element', () => {
    const { container } = render(<AppBar>Content</AppBar>);
    expect(container.querySelector('header')).toBeInTheDocument();
  });

  it('renders with default position fixed', () => {
    const { container } = render(<AppBar>Fixed</AppBar>);
    const appbar = container.querySelector('header');
    expect(appbar?.className).toContain('appBar--fixed');
  });

  it('renders with different position values', () => {
    const { rerender, container } = render(<AppBar position="absolute">Absolute</AppBar>);
    let appbar = container.querySelector('header');
    expect(appbar?.className).toContain('appBar--absolute');

    rerender(<AppBar position="sticky">Sticky</AppBar>);
    appbar = container.querySelector('header');
    expect(appbar?.className).toContain('appBar--sticky');

    rerender(<AppBar position="static">Static</AppBar>);
    appbar = container.querySelector('header');
    expect(appbar?.className).toContain('appBar--static');
  });

  it('renders with default color primary', () => {
    const { container } = render(<AppBar>Primary</AppBar>);
    const appbar = container.querySelector('header');
    expect(appbar?.className).toContain('appBar--primary');
  });

  it('renders with different colors', () => {
    const { rerender, container } = render(<AppBar color="secondary">Secondary</AppBar>);
    let appbar = container.querySelector('header');
    expect(appbar?.className).toContain('appBar--secondary');

    rerender(<AppBar color="default">Default</AppBar>);
    appbar = container.querySelector('header');
    expect(appbar?.className).toContain('appBar--default');

    rerender(<AppBar color="transparent">Transparent</AppBar>);
    appbar = container.querySelector('header');
    expect(appbar?.className).toContain('appBar--transparent');
  });

  it('renders with elevation', () => {
    const { rerender, container } = render(<AppBar elevation={0}>E0</AppBar>);
    let appbar = container.querySelector('header');
    expect(appbar).toBeInTheDocument();

    rerender(<AppBar elevation={8}>E8</AppBar>);
    appbar = container.querySelector('header');
    expect(appbar).toBeInTheDocument();
  });

  it('accepts custom className', () => {
    const { container } = render(<AppBar className="custom-appbar">Custom</AppBar>);
    const appbar = container.querySelector('header');
    expect(appbar).toHaveClass('custom-appbar');
  });

  it('accepts inline styles via sx prop', () => {
    const { container } = render(<AppBar sx={{ padding: 8 }}>Styled</AppBar>);
    expect(container.querySelector('header')).toBeInTheDocument();
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLElement>();
    render(<AppBar ref={ref}>Ref</AppBar>);
    expect(ref.current).toBeInstanceOf(HTMLElement);
  });
});
