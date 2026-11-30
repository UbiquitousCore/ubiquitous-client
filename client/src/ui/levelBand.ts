/**
 * How hard a creature is for the player, by how many levels it stands above
 * or below them, as the target frame colours its level.
 */

export type LevelBand = 'trivial' | 'easy' | 'even' | 'hard' | 'deadly';

export function levelBand(creatureLevel: number, playerLevel: number): LevelBand {
  const above = creatureLevel - playerLevel;
  if (above <= -6) return 'trivial';
  if (above <= -3) return 'easy';
  if (above <= 2) return 'even';
  if (above <= 4) return 'hard';
  return 'deadly';
}

/** The theme colour each band is written in. */
export const LEVEL_BAND_COLOUR: Readonly<Record<LevelBand, string>> = {
  trivial: 'var(--color-level-trivial)',
  easy: 'var(--color-level-easy)',
  even: 'var(--color-level-even)',
  hard: 'var(--color-level-hard)',
  deadly: 'var(--color-level-deadly)',
};
