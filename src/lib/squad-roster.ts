export const SQUAD_KEY = 'spg:squad-roster:v1';
export const SQUAD_SIZE = 4;

export interface SquadRoster {
  type: 'spg-squad-roster';
  schemaVersion: 1;
  teamA: (string | null)[];
  teamB: (string | null)[];
}

export function emptySquadRoster(): SquadRoster {
  return {
    type: 'spg-squad-roster',
    schemaVersion: 1,
    teamA: Array.from({ length: SQUAD_SIZE }, () => null),
    teamB: Array.from({ length: SQUAD_SIZE }, () => null),
  };
}

export function findSquadDuplicate(teamA: (string | null)[], teamB: (string | null)[]): string | null {
  const seen = new Set<string>();
  for (const id of [...teamA, ...teamB]) {
    if (id === null) continue;
    if (seen.has(id)) return id;
    seen.add(id);
  }
  return null;
}

export function validateSquadRoster(input: unknown, allowedIds: ReadonlySet<string>): SquadRoster {
  if (!input || typeof input !== 'object') throw new Error('format');
  const data = input as Record<string, unknown>;
  if (data.type !== 'spg-squad-roster' || data.schemaVersion !== 1) throw new Error('format');
  if (!Array.isArray(data.teamA) || data.teamA.length !== SQUAD_SIZE) throw new Error('format');
  if (!Array.isArray(data.teamB) || data.teamB.length !== SQUAD_SIZE) throw new Error('format');

  const checkSlots = (slots: unknown[]): (string | null)[] =>
    slots.map((slot) => {
      if (slot === null) return null;
      if (typeof slot !== 'string' || !allowedIds.has(slot)) throw new Error('character');
      return slot;
    });

  const teamA = checkSlots(data.teamA);
  const teamB = checkSlots(data.teamB);
  if (findSquadDuplicate(teamA, teamB) !== null) throw new Error('duplicate');
  return { type: 'spg-squad-roster', schemaVersion: 1, teamA, teamB };
}

export interface SquadTemplate {
  id: 'f2p-split' | 'cinderella-split' | 'red-rose-split';
  teamA: readonly string[];
  teamB: readonly string[];
}

export const SQUAD_TEMPLATES: readonly SquadTemplate[] = [
  {
    id: 'f2p-split',
    teamA: ['detective', 'cordelia', 'cynthia-ii', 'firtho'],
    teamB: ['rex', 'tinsley', 'grimm', 'gratia'],
  },
  {
    id: 'cinderella-split',
    teamA: ['cinderella', 'cordelia', 'cynthia-ii', 'firtho'],
    teamB: ['rex', 'tinsley', 'grimm', 'gratia'],
  },
  {
    id: 'red-rose-split',
    teamA: ['cinderella', 'red-rose', 'cynthia-ii', 'firtho'],
    teamB: ['rex', 'tinsley', 'grimm', 'gratia'],
  },
];
