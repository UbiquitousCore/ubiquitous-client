/**
 * What the renderer must build and take down to match the world. By identity,
 * not by key: a world reset hands out the same tile coordinates and the same
 * local ids again, and when it refills before the renderer has looked (the
 * frame loop is stopped between characters), a match by key keeps the last
 * world's ground and bodies standing in for the new one's.
 */

/** The keys of built things the world no longer holds, or holds as something else. */
export function staleKeys<K, B>(
  built: ReadonlyMap<K, B>,
  live: { get(key: K): unknown },
  builtFrom: (one: B) => unknown,
): K[] {
  const stale: K[] = [];
  for (const [key, one] of built) if (live.get(key) !== builtFrom(one)) stale.push(key);
  return stale;
}
