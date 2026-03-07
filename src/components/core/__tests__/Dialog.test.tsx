import { useState } from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '../../../test-utils';
import { Dialog, DialogTitle, DialogContent, DialogActions } from '../Dialog/Dialog';

describe('Dialog', () => {
  const TestDialog = () => {
    const [open, setOpen] = useState(true);
    return (
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Dialog Title</DialogTitle>
        <DialogContent>Dialog body content</DialogContent>
        <DialogActions>
          <button onClick={() => setOpen(false)}>Close</button>
        </DialogActions>
      </Dialog>
    );
  };

  it('renders dialog when open is true', () => {
    render(<TestDialog />);
    expect(screen.getByText('Dialog Title')).toBeInTheDocument();
    expect(screen.getByText('Dialog body content')).toBeInTheDocument();
  });

  it('renders DialogTitle component', () => {
    render(
      <Dialog open={true} onClose={() => {}}>
        <DialogTitle>My Title</DialogTitle>
      </Dialog>
    );
    expect(screen.getByText('My Title')).toBeInTheDocument();
  });

  it('renders DialogContent component', () => {
    render(
      <Dialog open={true} onClose={() => {}}>
        <DialogContent>Body content</DialogContent>
      </Dialog>
    );
    expect(screen.getByText('Body content')).toBeInTheDocument();
  });

  it('renders DialogActions component', () => {
    render(
      <Dialog open={true} onClose={() => {}}>
        <DialogActions>
          <button>Action Button</button>
        </DialogActions>
      </Dialog>
    );
    expect(screen.getByText('Action Button')).toBeInTheDocument();
  });

  it('renders close button', () => {
    render(
      <Dialog open={true} onClose={() => {}}>
        Content
      </Dialog>
    );
    expect(screen.getByLabelText('Close dialog')).toBeInTheDocument();
  });

  it('renders with different maxWidth values', () => {
    const { rerender } = render(
      <Dialog open={true} onClose={() => {}} maxWidth="xs">
        XS
      </Dialog>
    );
    expect(screen.getByText('XS')).toBeInTheDocument();

    rerender(
      <Dialog open={true} onClose={() => {}} maxWidth="lg">
        LG
      </Dialog>
    );
    expect(screen.getByText('LG')).toBeInTheDocument();
  });

  it('renders with fullWidth prop', () => {
    render(
      <Dialog open={true} onClose={() => {}} fullWidth>
        Full Width
      </Dialog>
    );
    expect(screen.getByText('Full Width')).toBeInTheDocument();
  });

  it('accepts custom className', () => {
    const { container } = render(
      <Dialog open={true} onClose={() => {}} className="custom-dialog">
        Custom
      </Dialog>
    );
    const dialog = container.querySelector('[role="dialog"]');
    expect(dialog).toHaveClass('custom-dialog');
  });

  it('renders DialogContent with dividers', () => {
    render(
      <Dialog open={true} onClose={() => {}}>
        <DialogContent dividers>Content with dividers</DialogContent>
      </Dialog>
    );
    expect(screen.getByText('Content with dividers')).toBeInTheDocument();
  });

  it('renders all subcomponents together', () => {
    render(
      <Dialog open={true} onClose={() => {}}>
        <DialogTitle>Complete Dialog</DialogTitle>
        <DialogContent dividers>Complete dialog content</DialogContent>
        <DialogActions>
          <button>Confirm</button>
          <button>Cancel</button>
        </DialogActions>
      </Dialog>
    );
    expect(screen.getByText('Complete Dialog')).toBeInTheDocument();
    expect(screen.getByText('Complete dialog content')).toBeInTheDocument();
    expect(screen.getByText('Confirm')).toBeInTheDocument();
    expect(screen.getByText('Cancel')).toBeInTheDocument();
  });
});
