import { Corporation } from '../../data/corporations';

export function getExpansionColor(option: Corporation) {
  return option.expansion === 'venus'
    ? '#1976d2'
    : option.expansion === 'prelude'
      ? '#43a047'
      : '#fb8c00';
}
