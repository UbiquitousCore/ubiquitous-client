/** Shown in place of the level of a character this server cannot enter. */
export function lockedCharacterLine(needsGameVersion: string | undefined): string | null {
  return needsGameVersion ? `Needs game version ${needsGameVersion}` : null;
}
