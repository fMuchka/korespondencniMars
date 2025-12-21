export const PLAYER_NAMES = ['TheSeccol', 'petman13', 'Ajvo'];

/** Sorted list of known players */
export const getPlayerNames = (): string[] => {
  // defensive copy
  const copy = [...PLAYER_NAMES];
  return copy.sort((a, b) => a.localeCompare(b));
};
