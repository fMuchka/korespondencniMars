import { Corporation } from '../../data/corporations';
import { Expansions } from '../../data/enums';

export function getExpansionColor(option: Corporation) {
  switch (option.expansion) {
    case Expansions.Venus:
      return '#1976d2';
    case Expansions.Base:
      return '#444444';
    case Expansions.Prelude:
      return '#9e0084';
    case Expansions.Colonies:
      return 'rgb(110, 98, 98)';
  }
}
