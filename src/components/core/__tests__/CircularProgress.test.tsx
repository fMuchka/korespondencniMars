import { describe, it, expect } from 'vitest';
import { render } from '../../../test-utils';
import { CircularProgress } from '../CircularProgress/CircularProgress';

describe('CircularProgress', () => {
  it('renders with default indeterminate variant', () => {
    const { container } = render(<CircularProgress />);
    const progress = container.querySelector('[role="progressbar"]');
    expect(progress?.className).toContain('circularProgress--indeterminate');
  });

  it('renders with determinate variant', () => {
    const { container } = render(<CircularProgress variant="determinate" value={75} />);
    const progress = container.querySelector('[role="progressbar"]');
    expect(progress?.className).toContain('circularProgress--determinate');
  });

  it('renders with custom size', () => {
    const { container } = render(<CircularProgress size={60} />);
    const progress = container.querySelector('[role="progressbar"]');
    expect(progress).toBeInTheDocument();
  });

  it('renders with different colors', () => {
    const { rerender, container } = render(<CircularProgress color="primary" />);
    let progress = container.querySelector('[role="progressbar"]');
    expect(progress?.className).toContain('circularProgress--primary');

    rerender(<CircularProgress color="error" />);
    progress = container.querySelector('[role="progressbar"]');
    expect(progress?.className).toContain('circularProgress--error');

    rerender(<CircularProgress color="success" />);
    progress = container.querySelector('[role="progressbar"]');
    expect(progress?.className).toContain('circularProgress--success');
  });

  it('renders SVG element', () => {
    const { container } = render(<CircularProgress />);
    const progress = container.querySelector('[role="progressbar"]');
    const svg = progress?.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('renders circle element with proper attributes', () => {
    const { container } = render(<CircularProgress variant="determinate" value={50} />);
    const progress = container.querySelector('[role="progressbar"]');
    const circle = progress?.querySelector('circle');
    expect(circle).toBeInTheDocument();
  });

  it('accepts custom thickness', () => {
    const { container } = render(<CircularProgress thickness={5} />);
    expect(container.querySelector('[role="progressbar"]')).toBeInTheDocument();
  });

  it('accepts custom className', () => {
    const { container } = render(<CircularProgress className="custom-progress" />);
    expect(container.querySelector('[role="progressbar"]')).toHaveClass('custom-progress');
  });

  it('accepts inline styles via sx prop', () => {
    const { container } = render(<CircularProgress sx={{ opacity: 0.5 }} />);
    const progress = container.querySelector('[role="progressbar"]');
    expect(progress).toBeInTheDocument();
  });
});
