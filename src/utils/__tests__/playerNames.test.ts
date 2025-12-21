import { describe, it, expect } from 'vitest';
import { getPlayerNames } from '../playerNames';

const EXPECTED_NAMES = ['TheSeccol', 'petman13', 'Ajvo'];

describe('playerNames utility', () => {
  it('returns the predefined roster', () => {
    const names = getPlayerNames();

    expect(new Set(names)).toEqual(new Set(EXPECTED_NAMES));
  });

  it('returns names sorted alphabetically (case-insensitive)', () => {
    const names = getPlayerNames();
    const sorted = [...names].sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: 'base' })
    );

    expect(names).toEqual(sorted);
  });

  it('returns a defensive copy', () => {
    const names = getPlayerNames();
    names.push('Hacker');

    const fresh = getPlayerNames();
    expect(fresh).not.toContain('Hacker');
  });
});
