import { describe, it, expect, vi, beforeEach, type Mock } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from '../../test-utils';
import CSVImportDialog from '../CSVImportDialog';
import type { PlayerData } from '../PlayerForm';

const mockPlayers: PlayerData[] = [
  {
    id: 'import-1',
    name: 'Ajvo',
    corporation: '',
    terraformingRating: 55,
    awards: 9,
    milestones: 5,
    greeneries: 3,
    cities: 5,
    victoryPoints: 4,
    total: 81,
    rank: 1,
  },
];

const mockParseRows = [
  {
    player: mockPlayers[0],
    parseErrors: [] as string[],
  },
];

vi.mock('../../utils/csvImporter', () => ({
  parseCSV: vi.fn(() => mockParseRows),
  validateImportedPlayers: vi.fn(() => ({})),
}));

const mockOnClose = vi.fn();
const mockOnImport = vi.fn();

describe('CSVImportDialog', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders file input and preview after upload', async () => {
    render(<CSVImportDialog open onClose={mockOnClose} onImport={mockOnImport} />);

    const fileInput = screen.getByTestId('csv-file-input');
    const file = new File(['csv-content'], 'players.csv', { type: 'text/csv' });
    Object.defineProperty(file, 'text', {
      value: async () => 'csv-content',
    });

    await userEvent.upload(fileInput, file);

    await waitFor(() => {
      expect(screen.getByText('Ajvo')).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /import/i })).not.toBeDisabled();
  });

  it('shows parsing errors before enabling import', async () => {
    const parseCSV = (await import('../../utils/csvImporter')).parseCSV as unknown as Mock;
    parseCSV.mockReturnValueOnce([
      {
        player: mockPlayers[0],
        parseErrors: ['Line 2: Terraforming Rating is invalid'],
      },
    ]);

    render(<CSVImportDialog open onClose={mockOnClose} onImport={mockOnImport} />);

    const fileInput = screen.getByTestId('csv-file-input');
    const file = new File(['bad'], 'players.csv', { type: 'text/csv' });
    Object.defineProperty(file, 'text', {
      value: async () => 'bad',
    });
    await userEvent.upload(fileInput, file);

    await waitFor(() => {
      expect(screen.getByText(/line 2/i)).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /import/i })).toBeDisabled();
  });

  it('calls onImport with parsed players when import is clicked', async () => {
    render(<CSVImportDialog open onClose={mockOnClose} onImport={mockOnImport} />);

    const fileInput = screen.getByTestId('csv-file-input');
    const file = new File(['csv-content'], 'players.csv', { type: 'text/csv' });
    Object.defineProperty(file, 'text', {
      value: async () => 'csv-content',
    });
    await userEvent.upload(fileInput, file);

    const importBtn = await screen.findByRole('button', { name: /import/i });
    await userEvent.click(importBtn);

    expect(mockOnImport).toHaveBeenCalledWith(mockPlayers);
    expect(mockOnClose).toHaveBeenCalled();
  });
});
