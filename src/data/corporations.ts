import { Expansions } from './enums';

export type Corporation = {
  key: string;
  name: string;
  color: string;
  expansion: Expansions;
};

// Canonical list (base + Prelude + Venus Next) — curated for UI use.
// Each corporation has an `expansion` tag to allow filtering/search boosts in the UI.
export const CORPORATIONS: Corporation[] = (
  [
    { key: 'IN', name: 'Inventrix', color: '#9b59b6', expansion: Expansions.Base },
    { key: 'PB', name: 'Phobolog', color: '#e67e22', expansion: Expansions.Base },
    { key: 'HE', name: 'Helion', color: '#f39c12', expansion: Expansions.Base },
    { key: 'TE', name: 'Teractor', color: '#95a5a6', expansion: Expansions.Base },
    { key: 'SS', name: 'Saturn Systems', color: '#16a085', expansion: Expansions.Base },
    {
      key: 'UN',
      name: 'United Nations Mars Initiative',
      color: '#4b86b4',
      expansion: Expansions.Base,
    },
    { key: 'IC', name: 'Interplanetary Cinematics', color: '#f2994a', expansion: Expansions.Base },
    { key: 'CR', name: 'Credicor', color: '#2f80ed', expansion: Expansions.Base },
    { key: 'TG', name: 'ThorGate', color: '#2d9cdb', expansion: Expansions.Base },
    { key: 'MG', name: 'Mining Guild', color: '#b5832a', expansion: Expansions.Base },
    { key: 'EC', name: 'Ecoline', color: '#27ae60', expansion: Expansions.Base },
    { key: 'TR', name: 'Tharsis Republic', color: '#34495e', expansion: Expansions.Base },
    { key: 'CS', name: 'Cheung Shing Mars', color: '#e74c3c', expansion: Expansions.Prelude },
    { key: 'PL', name: 'Point Luna', color: '#d35400', expansion: Expansions.Prelude },
    { key: 'RI', name: 'Robinson Industries', color: '#7f8c8d', expansion: Expansions.Prelude },
    { key: 'VT', name: 'Valley Trust', color: '#3498db', expansion: Expansions.Prelude },
    { key: 'VD', name: 'Vitor', color: '#8e44ad', expansion: Expansions.Prelude },
    { key: 'AP', name: 'Aphrodite', color: '#c0392b', expansion: Expansions.Venus },
    { key: 'MN', name: 'Manutech', color: '#16a085', expansion: Expansions.Venus },
    { key: 'VR', name: 'Viron', color: '#2980b9', expansion: Expansions.Venus },
    { key: 'MS', name: 'Morning Star Inc.', color: '#f39c12', expansion: Expansions.Venus },
    { key: 'CE', name: 'Celestic', color: '#b23aee', expansion: Expansions.Venus },
    { key: 'SP', name: 'Splice', color: '#27ae60', expansion: Expansions.Venus },
    { key: 'RC', name: 'Recyclon', color: '#795548', expansion: Expansions.Venus },
    { key: 'AC', name: 'Arcadian Communities', color: '#1abc9c', expansion: Expansions.Venus },
    { key: 'PU', name: 'Pharmacy Union', color: '#9b59b6', expansion: Expansions.Venus },
    { key: 'AD', name: 'AstroDrill', color: '#34495e', expansion: Expansions.Venus },
    { key: 'AR', name: 'Ariador', color: '#1e90ff', expansion: Expansions.Colonies },
    { key: 'AK', name: 'Arklight', color: '#ffd700', expansion: Expansions.Colonies },
    { key: 'PM', name: 'Polyphemos', color: '#ff4500', expansion: Expansions.Colonies },
    { key: 'PD', name: 'Poseidon', color: '#006994', expansion: Expansions.Colonies },
    {
      key: 'SC',
      name: 'Storm Craft Incorporated',
      color: '#708090',
      expansion: Expansions.Colonies,
    },
  ] as Corporation[]
).sort((a, b) => a.name.localeCompare(b.name));
