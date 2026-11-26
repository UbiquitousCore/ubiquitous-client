/**
 * Which units wear the quest ring under their feet whether selected or not:
 * every living creature an unfinished objective in the quest log is about,
 * and every one a quest the player holds is handed in to.
 */

import type { QuestRecord } from '../net/GameConnection';

/** Creature entries the log's unfinished objectives are about. */
export function wantedCreatures(quests: readonly QuestRecord[]): ReadonlySet<number> {
  const wanted = new Set<number>();
  for (const quest of quests) {
    for (const objective of quest.objectives ?? []) {
      const done = Math.max(objective.killed, objective.triggered);
      if (objective.objectiveCreature && done < objective.goalCount)
        wanted.add(objective.objectiveCreature);
    }
  }
  return wanted;
}

/** The marks a giver wears for a quest the player already holds; `available` is one not taken yet. */
const HELD_QUEST_MARKS = new Set(['incomplete', 'finished']);

export interface RingCandidate {
  kind: string;
  entry: number;
  questMark?: string;
  networkDead?: boolean;
}

export function wearsQuestRing(unit: RingCandidate, wanted: ReadonlySet<number>): boolean {
  if (unit.kind !== 'creature' || unit.networkDead) return false;
  return (
    wanted.has(unit.entry) || (unit.questMark !== undefined && HELD_QUEST_MARKS.has(unit.questMark))
  );
}
