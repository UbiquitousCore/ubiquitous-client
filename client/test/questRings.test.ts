import { describe, expect, it } from 'vitest';

import { wantedCreatures, wearsQuestRing } from '../src/gameplay/questRings';
import type { QuestObjective, QuestRecord } from '../src/net/GameConnection';

function objective(over: Partial<QuestObjective>): QuestObjective {
  return {
    index: 0,
    killed: 0,
    triggered: 0,
    held: 0,
    objectiveItem: 0,
    objectiveItemCount: 0,
    goalCount: 8,
    objectiveStringId: 0,
    ...over,
  };
}

const wolves: QuestRecord = {
  id: 1,
  name: 'Wolves!',
  status: 'incomplete',
  objectives: [objective({ objectiveCreature: 300 })],
};

describe('the quest ring', () => {
  it('rings every living creature an objective still wants, selected or not', () => {
    const wanted = wantedCreatures([wolves]);
    expect(wearsQuestRing({ kind: 'creature', entry: 300 }, wanted)).toBe(true);
    expect(wearsQuestRing({ kind: 'creature', entry: 301 }, wanted)).toBe(false);
    expect(wearsQuestRing({ kind: 'creature', entry: 300, networkDead: true }, wanted)).toBe(false);
  });

  it('lets them go once enough are killed', () => {
    const done: QuestRecord = {
      id: 1,
      name: 'Wolves!',
      status: 'incomplete',
      objectives: [objective({ objectiveCreature: 300, killed: 8 })],
    };
    expect(wantedCreatures([done]).has(300)).toBe(false);
  });

  it('rings the one a held quest is handed in to, and not a giver of quests not taken', () => {
    const none = new Set<number>();
    expect(wearsQuestRing({ kind: 'creature', entry: 5, questMark: 'finished' }, none)).toBe(true);
    expect(wearsQuestRing({ kind: 'creature', entry: 5, questMark: 'incomplete' }, none)).toBe(
      true,
    );
    expect(wearsQuestRing({ kind: 'creature', entry: 5, questMark: 'available' }, none)).toBe(
      false,
    );
    expect(wearsQuestRing({ kind: 'creature', entry: 5 }, none)).toBe(false);
  });

  it('rings a creature an objective asks to use something on, until it is done', () => {
    const lure: QuestRecord = {
      id: 2,
      name: 'Lure',
      status: 'incomplete',
      objectives: [objective({ objectiveCreature: 400, goalCount: 1 })],
    };
    expect(wantedCreatures([lure]).has(400)).toBe(true);
    const lured = {
      ...lure,
      objectives: [objective({ objectiveCreature: 400, goalCount: 1, triggered: 1 })],
    };
    expect(wantedCreatures([lured]).has(400)).toBe(false);
  });

  it('never rings another player', () => {
    expect(wearsQuestRing({ kind: 'player', entry: 300 }, wantedCreatures([wolves]))).toBe(false);
  });
});
