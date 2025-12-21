import type { PlayerData } from '../components/PlayerForm';

export interface ParseResult {
  player: PlayerData;
  parseErrors: string[];
}

/**
 * Parse CSV content into PlayerData array
 * Expected CSV format:
 * Player,TerraformingRating,Awards,Milestones,Greenery,City,VictoryPoints,Total
 * Ajvo,55,9,5,3,5,4,81
 */
export const parseCSV = (content: string): ParseResult[] => {
  const lines = content
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length === 0) {
    return [];
  }

  // Parse header
  const headerLine = lines[0];
  const headers = headerLine.split(',').map((h) => h.trim().toLowerCase());

  // Map column names to indices
  const colMap: Record<string, number> = {};
  headers.forEach((h, idx) => {
    colMap[h] = idx;
  });

  // Validate required columns
  const requiredColumns = [
    'player',
    'terraformingrating',
    'awards',
    'milestones',
    'greenery',
    'city',
    'victorypoints',
  ];
  const hasRequiredColumns = requiredColumns.every((col) => col in colMap);

  if (!hasRequiredColumns) {
    return [
      {
        player: {
          id: '',
          name: '',
          corporation: '',
          terraformingRating: 1,
          awards: 0,
          milestones: 0,
          greeneries: 0,
          cities: 0,
          victoryPoints: 0,
          total: 0,
          rank: 1,
        },
        parseErrors: [`Invalid CSV format. Expected columns: ${requiredColumns.join(', ')}`],
      },
    ];
  }

  const results: ParseResult[] = [];

  for (let lineIdx = 1; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx];
    const columns = line.split(',').map((c) => c.trim());
    const parseErrors: string[] = [];

    try {
      const name = columns[colMap['player']] || '';

      // Validate required fields
      if (!name || name.trim().length === 0) {
        parseErrors.push('Name is required');
      }

      const terraformingStr = columns[colMap['terraformingrating']] || '1';
      const awardsStr = columns[colMap['awards']] || '0';
      const milestonesStr = columns[colMap['milestones']] || '0';
      const greeneryStr = columns[colMap['greenery']] || '0';
      const cityStr = columns[colMap['city']] || '0';
      const victoryPointsStr = columns[colMap['victorypoints']] || '0';

      // Validate numeric fields
      const terraformingRating = validateNumber(
        terraformingStr,
        'Terraforming Rating',
        parseErrors
      );
      const awards = validateNumber(awardsStr, 'Awards', parseErrors);
      const milestones = validateNumber(milestonesStr, 'Milestones', parseErrors);
      const greeneries = validateNumber(greeneryStr, 'Greeneries', parseErrors);
      const cities = validateNumber(cityStr, 'Cities', parseErrors);
      const victoryPoints = validateNumber(victoryPointsStr, 'Victory Points', parseErrors);

      // Validate ranges
      if (awards < 0 || awards > 15) {
        parseErrors.push(`Awards must be 0-15, got ${awards}`);
      }
      if (milestones < 0 || milestones > 15) {
        parseErrors.push(`Milestones must be 0-15, got ${milestones}`);
      }

      const total = terraformingRating + awards + milestones + greeneries + cities + victoryPoints;

      const player: PlayerData = {
        id: `player-${lineIdx}`,
        name,
        corporation: '',
        terraformingRating,
        awards,
        milestones,
        greeneries,
        cities,
        victoryPoints,
        total,
        rank: 1,
      };

      // Prepend line number to all errors
      const errorMessagesWithLineNumber = parseErrors.map((err) => `Line ${lineIdx + 1}: ${err}`);

      results.push({ player, parseErrors: errorMessagesWithLineNumber });
    } catch (error) {
      results.push({
        player: {
          id: `player-${lineIdx}`,
          name: '',
          corporation: '',
          terraformingRating: 1,
          awards: 0,
          milestones: 0,
          greeneries: 0,
          cities: 0,
          victoryPoints: 0,
          total: 0,
          rank: 1,
        },
        parseErrors: [
          `Line ${lineIdx + 1}: ${error instanceof Error ? error.message : 'Unknown error'}`,
        ],
      });
    }
  }

  return results;
};

/**
 * Validate that a string is a valid number
 */
function validateNumber(value: string, fieldName: string, errors: string[]): number {
  const num = Number(value);
  if (isNaN(num)) {
    errors.push(`${fieldName} must be a number, got "${value}"`);
    return 0;
  }
  return num;
}

/**
 * Validate imported players for duplicates and range errors
 */
export const validateImportedPlayers = (players: PlayerData[]): Record<string, string[]> => {
  const errors: Record<string, string[]> = {};
  const seenNames = new Set<string>();
  const seenCorporations = new Set<string>();

  players.forEach((player, idx) => {
    const playerKey = player.id || `row-${idx}`;
    const playerErrors: string[] = [];

    // Check for duplicate names
    if (player.name && seenNames.has(player.name.toLowerCase())) {
      playerErrors.push(`Duplicate player name: ${player.name}`);
    }
    if (player.name) {
      seenNames.add(player.name.toLowerCase());
    }

    // Check for duplicate corporations
    if (player.corporation && seenCorporations.has(player.corporation.toLowerCase())) {
      playerErrors.push(`Duplicate corporation: ${player.corporation}`);
    }
    if (player.corporation) {
      seenCorporations.add(player.corporation.toLowerCase());
    }

    // Validate numeric ranges
    if (player.awards < 0 || player.awards > 15) {
      playerErrors.push(`Awards must be 0-15, got ${player.awards}`);
    }
    if (player.milestones < 0 || player.milestones > 15) {
      playerErrors.push(`Milestones must be 0-15, got ${player.milestones}`);
    } else if (player.milestones % 5 !== 0) {
      playerErrors.push(`Milestones must step by 5, got ${player.milestones}`);
    }
    if (player.terraformingRating < 1) {
      playerErrors.push(`Terraforming Rating must be >= 1, got ${player.terraformingRating}`);
    }
    if (player.greeneries < 0) {
      playerErrors.push(`Greeneries must be >= 0, got ${player.greeneries}`);
    }
    if (player.cities < 0) {
      playerErrors.push(`Cities must be >= 0, got ${player.cities}`);
    }
    if (player.victoryPoints < 0) {
      playerErrors.push(`Victory Points must be >= 0, got ${player.victoryPoints}`);
    }

    if (playerErrors.length > 0) {
      errors[playerKey] = playerErrors;
    }
  });

  return errors;
};
