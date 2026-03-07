import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test-utils';
import { Toolbar } from '../Toolbar/Toolbar';

describe('Toolbar', () => {
  it('renders with regular variant by default', () => {
    const { container } = render(<Toolbar>Content</Toolbar>);
    const toolbar = container.querySelector('div');
    expect(toolbar?.className).toContain('toolbar--regular');
  });

  it('renders with different variants', () => {
    const { rerender, container } = render(<Toolbar variant="regular">Regular</Toolbar>);
    let toolbar = container.querySelector('div');
    expect(toolbar?.className).toContain('toolbar--regular');

    rerender(<Toolbar variant="dense">Dense</Toolbar>);
    toolbar = container.querySelector('div');
    expect(toolbar?.className).toContain('toolbar--dense');
  });

  it('renders children', () => {
    render(
      <Toolbar>
        <button>Button 1</button>
        <button>Button 2</button>
      </Toolbar>
    );
    expect(screen.getByText('Button 1')).toBeInTheDocument();
    expect(screen.getByText('Button 2')).toBeInTheDocument();
  });

  it('renders with disableGutters', () => {
    const { container } = render(<Toolbar disableGutters>No Gutters</Toolbar>);
    const toolbar = container.querySelector('div');
    expect(toolbar?.className).toContain('toolbar--noGutters');
  });

  it('accepts custom className', () => {
    const { container } = render(<Toolbar className="custom-toolbar">Custom</Toolbar>);
    const toolbar = container.querySelector('div');
    expect(toolbar).toHaveClass('custom-toolbar');
  });

  it('accepts inline styles via sx prop', () => {
    const { container } = render(<Toolbar sx={{ padding: 8 }}>Styled</Toolbar>);
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('combines multiple props', () => {
    const { container } = render(
      <Toolbar variant="dense" disableGutters>
        Combined
      </Toolbar>
    );
    const toolbar = container.querySelector('div');
    expect(toolbar?.className).toContain('toolbar--dense');
    expect(toolbar?.className).toContain('toolbar--noGutters');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Toolbar ref={ref}>Ref</Toolbar>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
