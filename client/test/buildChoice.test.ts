import { describe, expect, it } from 'vitest';

import { chooseBuild, PICK, pickPrompt, wrongVersionLine } from '../src/app/features/frontEnd/buildChoice';
import { lockedCharacterLine } from '../src/ui/frontend/lockedCharacter';

const old = { id: 'cached:oac-1.1.4-a', label: 'oac-1.1.4-a', version: '1.1.4' };
const later = { id: 'cached:oac-4.2.21-a', label: 'oac-4.2.21-a', version: '4.2.21' };
const nameless = { id: 'cached:mine', label: 'mine' };

describe('chooseBuild', () => {
  it('mounts the one saved build of the version the server plays', () => {
    expect(chooseBuild('4.2.21', [old, later])).toEqual({ kind: 'use', id: later.id });
  });

  it('says so and offers another file when no saved build is that version', () => {
    const choice = chooseBuild('2.2.0', [old, later]);
    expect(choice.kind).toBe('choose');
    if (choice.kind !== 'choose') return;
    expect(choice.prompt).toContain('2.2.0');
    expect(choice.options.at(-1)).toEqual({ id: PICK, label: 'Choose a 2.2.0 file...' });
    expect(choice.options[0].label).toContain('not 2.2.0');
  });

  it('asks which saved build it is when a build does not say its version', () => {
    const choice = chooseBuild('4.2.21', [old, nameless]);
    expect(choice.kind).toBe('choose');
    if (choice.kind !== 'choose') return;
    expect(choice.prompt).toBe('This server plays game version 4.2.21. Which of these is it?');
    expect(choice.options.find(option => option.id === nameless.id)?.label).toBe('mine');
  });

  it('asks for a file when nothing is saved', () => {
    expect(chooseBuild('4.2.21', [])).toEqual({ kind: 'pick' });
  });

  it('keeps the old choice when the server names no version', () => {
    expect(chooseBuild(null, [nameless])).toEqual({ kind: 'use', id: nameless.id });
    expect(chooseBuild(null, [old, later]).kind).toBe('choose');
  });
});

describe('the prompts', () => {
  it('names the version in the file prompt', () => {
    expect(pickPrompt('4.2.21')).toContain('4.2.21 .ipa');
    expect(pickPrompt(null)).toBe('Choose your Order & Chaos .ipa');
  });

  it('warns only when the chosen file names another version', () => {
    expect(wrongVersionLine('4.2.21', '1.1.4')).toContain('1.1.4');
    expect(wrongVersionLine('4.2.21', '4.2.21')).toBeNull();
    expect(wrongVersionLine('4.2.21', undefined)).toBeNull();
    expect(wrongVersionLine(null, '1.1.4')).toBeNull();
  });

  it('marks a character only when it needs a later version', () => {
    expect(lockedCharacterLine('4.2.21')).toBe('Needs game version 4.2.21');
    expect(lockedCharacterLine(undefined)).toBeNull();
  });
});
