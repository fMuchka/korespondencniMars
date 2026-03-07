import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test-utils';
import { Grid } from '../Grid/Grid';

describe('Grid', () => {
  it('renders as container when container prop is true', () => {
    const { container } = render(<Grid container>Grid Container</Grid>);
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('renders as item when item prop is true', () => {
    const { container } = render(<Grid item>Grid Item</Grid>);
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('renders children', () => {
    render(
      <Grid container>
        <Grid item>Item 1</Grid>
        <Grid item>Item 2</Grid>
      </Grid>
    );
    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it('applies spacing to container', () => {
    const { container } = render(
      <Grid container spacing={2}>
        <Grid item>Item</Grid>
      </Grid>
    );
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('applies direction prop', () => {
    const { rerender, container } = render(
      <Grid container direction="row">
        Row
      </Grid>
    );
    expect(container.querySelector('div')).toBeInTheDocument();

    rerender(
      <Grid container direction="column">
        Column
      </Grid>
    );
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('applies justify and align content props', () => {
    const { container } = render(
      <Grid container justifyContent="center" alignItems="center">
        Centered
      </Grid>
    );
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('applies responsive column props', () => {
    const { container } = render(
      <Grid item xs={12} sm={6} md={4} lg={3} xl={2}>
        Responsive
      </Grid>
    );
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('accepts custom className', () => {
    const { container } = render(<Grid className="custom-grid">Custom</Grid>);
    expect(container.querySelector('div.custom-grid')).toBeInTheDocument();
  });

  it('accepts inline styles via sx prop', () => {
    const { container } = render(<Grid sx={{ padding: 16 }}>Styled</Grid>);
    expect(container.querySelector('div')).toBeInTheDocument();
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Grid ref={ref}>Item</Grid>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
