import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../../test-utils';
import DeveloperToolbar from '../DeveloperToolbar';

// Mock the dev settings module
vi.mock('../../dev/devSettings', () => ({
  isDevEnabled: vi.fn(() => true),
}));

// Mock Firebase
vi.mock('../../firebase', () => ({
  USE_FIREBASE_EMULATOR: true,
}));

describe('DeveloperToolbar', () => {
  it('renders the toolbar when dev mode is enabled', () => {
    render(<DeveloperToolbar />);

    // Check for the emulator chip
    expect(screen.getByText('Emulator')).toBeInTheDocument();
  });

  it('displays the correct emulator status', () => {
    render(<DeveloperToolbar />);

    const emulatorChip = screen.getByText('Emulator');
    expect(emulatorChip).toBeInTheDocument();
  });
});
