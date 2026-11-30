/** The selection ring in its quest colour, under every unit a current objective is about. */

import * as THREE from 'three';
import { TargetRing } from './TargetRing';
import type { RingPlacement } from './TargetRing';

export class QuestRings {
  readonly object = new THREE.Group();

  private readonly rings: TargetRing[] = [];

  /** One ring per placement; the rest of the pool hides. */
  set(placements: readonly RingPlacement[]): void {
    while (this.rings.length < placements.length) {
      const ring = new TargetRing();
      this.object.add(ring.object);
      this.rings.push(ring);
    }
    this.rings.forEach((ring, index) => ring.set(placements[index] ?? null));
  }

  clear(): void {
    for (const ring of this.rings) ring.clear();
  }

  dispose(): void {
    for (const ring of this.rings) ring.dispose();
  }
}
