import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '../../test-utils';
import { fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SubmitGameDialog from '../SubmitGameDialog';
import type { PlayerFormProps } from '../PlayerForm'; // Add this import

// Mock PlayerForm since we tested it separately and it's complex
vi.mock('../PlayerForm', () => ({
  default: ({ player, onChange, onRemove, showRemove, errors }: PlayerFormProps) => (
    <div data-testid={`player-form-${player.id}`}>
      <input
        aria-label="Name"
        value={player.name}
        onChange={(e) => onChange({ ...player, name: e.target.value })}
      />
      <input
        aria-label="Corporation"
        value={player.corporation}
        onChange={(e) => onChange({ ...player, corporation: e.target.value })}
      />
      {showRemove && <button onClick={onRemove}>Remove</button>}
      {errors?.name && <span>{errors.name}</span>}
      {errors?.corporation && <span>{errors.corporation}</span>}
    </div>
  ),
}));

// Mock Firebase Firestore
vi.mock('firebase/firestore', async () => {
  return {
    getFirestore: vi.fn(),
    connectFirestoreEmulator: vi.fn(),
    collection: vi.fn(),
    addDoc: vi.fn().mockResolvedValue({ id: 'mock-doc-id' }),
  };
});

vi.mock('../CSVImportDialog', () => ({
  default: ({
    open,
    onImport,
    onClose,
  }: {
    open: boolean;
    onImport: (
      players: {
        id: string;
        name: string;
        corporation: string;
        terraformingRating: number;
        awards: number;
        milestones: number;
        greeneries: number;
        cities: number;
        victoryPoints: number;
        total: number;
        rank: number;
      }[]
    ) => void;
    onClose: () => void;
  }) => {
    if (!open) return null;
    return (
      <div data-testid="csv-import-dialog" style={{ padding: '16px' }}>
        <button
          onClick={() =>
            onImport([
              {
                id: 'import-1',
                name: 'CSV Player',
                corporation: 'TharGate',
                terraformingRating: 20,
                awards: 5,
                milestones: 5,
                greeneries: 10,
                cities: 5,
                victoryPoints: 0,
                total: 45,
                rank: 1,
              },
            ])
          }
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          Import
        </button>
        <button
          onClick={onClose}
          style={{ padding: '8px 16px', marginLeft: '8px', cursor: 'pointer' }}
        >
          Cancel
        </button>
      </div>
    );
  },
}));

describe('SubmitGameDialog', () => {
  const mockOnClose = vi.fn();
  const mockOnSave = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders correctly with default single player', () => {
    render(<SubmitGameDialog onClose={mockOnClose} onSave={mockOnSave} />);

    expect(screen.getByText('Submit Game')).toBeInTheDocument();
    expect(screen.getByText('Add player')).toBeInTheDocument();
    expect(screen.getByTestId(/player-form-p-/)).toBeInTheDocument();
  });

  it('adds a new player when "Add player" is clicked', async () => {
    const user = userEvent.setup();
    render(<SubmitGameDialog onClose={mockOnClose} onSave={mockOnSave} />);

    const addBtn = screen.getByText('Add player');
    await user.click(addBtn);

    expect(screen.getAllByTestId(/player-form-/)).toHaveLength(2);
  });

  it('removes a player when remove is clicked', async () => {
    const user = userEvent.setup();
    render(<SubmitGameDialog onClose={mockOnClose} onSave={mockOnSave} />);

    // Add a second player first (remove button only shows when > 1 player)
    await user.click(screen.getByText('Add player'));
    expect(screen.getAllByTestId(/player-form-/)).toHaveLength(2);

    // Remove one
    const removeBtns = screen.getAllByText('Remove');
    await user.click(removeBtns[0]);

    expect(screen.getAllByTestId(/player-form-/)).toHaveLength(1);
  });

  it('shows error if saving without valid fields', async () => {
    render(<SubmitGameDialog onClose={mockOnClose} onSave={mockOnSave} />);

    // Try to save with empty default player
    const saveBtn = screen.getByRole('button', { name: 'Save' });

    // Button should be disabled due to validation
    expect(saveBtn).toBeDisabled();

    // Ensure onSave is not called
    expect(mockOnSave).not.toHaveBeenCalled();
  });

  it('saves correctly when data is valid', async () => {
    const user = userEvent.setup();
    render(<SubmitGameDialog onClose={mockOnClose} onSave={mockOnSave} />);

    // Check mock checkbox if visible (dev mode)
    // Determining if dev mode is active in test environment is tricky without mocking import.meta.env
    // But we can just fill valid data

    // Fill player data
    const nameInputs = screen.getAllByLabelText('Name');
    const corpInputs = screen.getAllByLabelText('Corporation');

    await user.type(nameInputs[0], 'Alice');
    await user.type(corpInputs[0], 'Tharsis'); // Validating uniqueness logic

    const saveBtn = screen.getByRole('button', { name: 'Save' });
    expect(saveBtn).not.toBeDisabled();

    await user.click(saveBtn);

    // onSave should be called
    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalled();
    });
  });

  it('imports players from CSV dialog and replaces list', async () => {
    const user = userEvent.setup();
    render(<SubmitGameDialog onClose={mockOnClose} onSave={mockOnSave} />);

    const importBtn = screen.getByRole('button', { name: /import from csv/i });
    await user.click(importBtn);

    const dialog = await screen.findByTestId('csv-import-dialog');
    expect(dialog).toBeInTheDocument();

    const importButtonInDialog = dialog.querySelector('button:nth-child(1)') as HTMLButtonElement;
    if (importButtonInDialog) {
      fireEvent.click(importButtonInDialog);
    }

    await waitFor(() => {
      expect(screen.getAllByTestId(/player-form-/)).toHaveLength(1);
      expect(screen.getAllByTestId(/player-form-/)[0]).toHaveAttribute(
        'data-testid',
        expect.stringContaining('import-1')
      );
    });
  });
});
