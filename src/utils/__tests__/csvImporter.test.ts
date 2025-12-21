import { describe, it, expect } from 'vitest';
import { parseCSV, validateImportedPlayers } from '../csvImporter';
import type { PlayerData } from '../../components/PlayerForm';

const sampleCSV = `Player,TerraformingRating,Awards,Milestones,Greenery,City,VictoryPoints,Total
Ajvo,55,9,5,3,5,4,81
TheSeccol,33,12,5,3,7,14,74
petman13,42,2,5,5,5,11,70`;

describe('csvImporter.parseCSV', () => {
  it('parses a well-formed CSV into PlayerData rows', () => {
    const rows = parseCSV(sampleCSV);

    expect(rows).toHaveLength(3);
    rows.forEach((row) => expect(row.parseErrors).toEqual([]));

    expect(rows[0].player).toEqual(
      expect.objectContaining({
        name: 'Ajvo',
        terraformingRating: 55,
        awards: 9,
        milestones: 5,
        greeneries: 3,
        cities: 5,
        victoryPoints: 4,
        total: 81,
      })
    );

    expect(rows[1].player).toEqual(
      expect.objectContaining({
        name: 'TheSeccol',
        cities: 7,
      })
    );

    expect(rows[2].player).toEqual(
      expect.objectContaining({
        name: 'petman13',
        total: 70,
      })
    );

    rows.forEach((row) => {
      expect(typeof row.player.id).toBe('string');
      expect(row.player.id.length).toBeGreaterThan(0);
    });
  });

  it('returns parse errors with line numbers for invalid numeric values', () => {
    const badCSV = `Player,TerraformingRating,Awards,Milestones,Greenery,City,VictoryPoints,Total
BadPlayer,abc,2,5,0,0,0,10`;

    const [row] = parseCSV(badCSV);

    expect(row.parseErrors).not.toEqual([]);
    expect(row.parseErrors[0]).toMatch(/line 2/i);
    expect(row.parseErrors[0]).toMatch(/terraforming rating/i);
  });

  it('returns parse errors when required fields are missing', () => {
    const missingCSV = `Player,TerraformingRating,Awards,Milestones,Greenery,City,VictoryPoints,Total
,30,1,5,0,0,0,36`;

    const [row] = parseCSV(missingCSV);

    expect(row.parseErrors).not.toEqual([]);
    expect(row.parseErrors[0]).toMatch(/line 2/i);
    expect(row.parseErrors[0]).toMatch(/name/i);
  });
});

describe('csvImporter.validateImportedPlayers', () => {
  const base: PlayerData = {
    id: 'p-1',
    name: 'Player 1',
    corporation: 'Credicor',
    terraformingRating: 20,
    awards: 2,
    milestones: 5,
    greeneries: 1,
    cities: 1,
    victoryPoints: 3,
    total: 32,
    rank: 1,
  };

  it('flags duplicate names and corporations', () => {
    const players: PlayerData[] = [
      base,
      {
        ...base,
        id: 'p-2',
        name: 'Player 1',
        corporation: 'Ecoline',
        rank: 2,
      },
      {
        ...base,
        id: 'p-3',
        name: 'Player 3',
        corporation: 'Credicor',
        rank: 3,
      },
    ];

    const errors = validateImportedPlayers(players);

    expect(errors['p-2']).toEqual(
      expect.arrayContaining([expect.stringMatching(/duplicate name/i)])
    );
    expect(errors['p-3']).toEqual(
      expect.arrayContaining([expect.stringMatching(/duplicate corporation/i)])
    );
  });

  it('flags numeric range violations', () => {
    const players: PlayerData[] = [
      base,
      {
        ...base,
        id: 'p-4',
        name: 'Rangey',
        corporation: 'Saturn Systems',
        awards: 20,
        milestones: 7,
        greeneries: -1,
        cities: 0,
        victoryPoints: 0,
        total: 20,
        rank: 2,
      },
    ];

    const errors = validateImportedPlayers(players);

    expect(errors['p-4']).toEqual(
      expect.arrayContaining([expect.stringMatching(/awards/i), expect.stringMatching(/0\.{2}15/i)])
    );
    expect(errors['p-4']).toEqual(
      expect.arrayContaining([expect.stringMatching(/milestones/i), expect.stringMatching(/step/i)])
    );
    expect(errors['p-4']).toEqual(expect.arrayContaining([expect.stringMatching(/greeneries/i)]));
  });
});
