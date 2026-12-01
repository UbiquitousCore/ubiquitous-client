/** Which stored game build to mount for a server that plays one game version. */

import type { AssetSource } from '../../../assets/AssetProvider';

export type BuildChoice =
  | { kind: 'use'; id: string }
  | { kind: 'choose'; prompt: string; options: Array<{ id: string; label: string }> }
  | { kind: 'pick' };

/** The id `Game.ensureSource` reads as "ask for a file". */
export const PICK = 'pick';

export function chooseBuild(wanted: string | null, cached: readonly AssetSource[]): BuildChoice {
  const matching = wanted ? cached.filter(build => build.version === wanted) : [];
  if (matching.length === 1) return { kind: 'use', id: matching[0].id };
  if (!wanted && cached.length === 1) return { kind: 'use', id: cached[0].id };
  if (cached.length === 0) return { kind: 'pick' };

  const offered = matching.length > 1 ? matching : cached;
  const allOther = cached.every(build => build.version !== undefined && build.version !== wanted);
  return {
    kind: 'choose',
    prompt: !wanted || matching.length > 0
      ? 'Game data:'
      : allOther
        ? `This server plays game version ${wanted}, and none of your saved game files is that version.`
        : `This server plays game version ${wanted}. Which of these is it?`,
    options: [
      ...offered.map(build => ({
        id: build.id,
        label: wanted && build.version && build.version !== wanted
          ? `${build.label} — version ${build.version}, not ${wanted}`
          : build.label,
      })),
      { id: PICK, label: wanted ? `Choose a ${wanted} file...` : 'Choose a different file...' },
    ],
  };
}

export function pickPrompt(wanted: string | null): string {
  return wanted
    ? `This server plays game version ${wanted}.\nChoose your Order & Chaos ${wanted} .ipa`
    : 'Choose your Order & Chaos .ipa';
}

/** What to say when the chosen file names another version than the server's; null when they agree or cannot be told. */
export function wrongVersionLine(wanted: string | null, chosen: string | undefined): string | null {
  if (!wanted || !chosen || chosen === wanted) return null;
  return `This file is game version ${chosen}, but the server plays ${wanted}. Some things may be missing or wrong.`;
}
