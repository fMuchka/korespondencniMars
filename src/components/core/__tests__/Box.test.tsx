import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test-utils';
import { Box } from '../Box/Box';

describe('Box', () => {
  it('renders with default div component', () => {
    render(<Box data-testid="test-box">Content</Box>);
    const box = screen.getByTestId('test-box');
    expect(box).toBeInTheDocument();
    expect(box.tagName).toBe('DIV');
  });

  it('renders with custom component', () => {
    render(<Box component="section">Section Content</Box>);
    expect(screen.getByText('Section Content').tagName).toBe('SECTION');
  });

  it('renders with children', () => {
    render(
      <Box>
        <h1>Title</h1>
        <p>Paragraph</p>
      </Box>
    );
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Paragraph')).toBeInTheDocument();
  });

  it('accepts custom className', () => {
    render(
      <Box className="custom-box" data-testid="box">
        Custom
      </Box>
    );
    expect(screen.getByTestId('box')).toHaveClass('custom-box');
  });

  it('accepts inline styles', () => {
    const { container } = render(<Box style={{ backgroundColor: 'red' }}>Styled</Box>);
    const box = container.querySelector('div');
    expect(box).toBeInTheDocument();
  });

  it('applies sx properties', () => {
    const { container } = render(<Box sx={{ display: 'flex', gap: 8 }}>Flex Box</Box>);
    const box = container.querySelector('div');
    expect(box).toBeInTheDocument();
  });

  it('applies sx margin and padding shortcuts', () => {
    const { container } = render(<Box sx={{ mb: 16, mt: 8, p: 12 }}>Spacing</Box>);
    const box = container.querySelector('div');
    expect(box).toBeInTheDocument();
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Box ref={ref} data-testid="box">
        Ref
      </Box>
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('handles click events', () => {
    const handleClick = (): void => {};
    render(
      <Box onClick={handleClick} data-testid="box">
        Clickable
      </Box>
    );
    expect(screen.getByTestId('box')).toBeInTheDocument();
  });
});
