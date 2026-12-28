import { z } from 'zod';
import { HIT_POINTS_MAX, type Sheet } from './sheet.js';

export const HitPoints = z.strictObject({
  hitPoints: z.int().min(0).max(HIT_POINTS_MAX),
  temporary: z.int().min(0).max(HIT_POINTS_MAX),
});
export type HitPoints = z.infer<typeof HitPoints>;

/** The hit points of a creature on the map, which has no sheet of its own to keep the maximum. */
export const Health = HitPoints.extend({
  maximum: z.int().min(1).max(HIT_POINTS_MAX),
});
export type Health = z.infer<typeof Health>;

export const HitPointChange = z.strictObject({
  /** "temporary" replaces the temporary hit points: they never add up. */
  kind: z.enum(['damage', 'heal', 'temporary']),
  amount: z.int().min(0).max(HIT_POINTS_MAX),
});
export type HitPointChange = z.infer<typeof HitPointChange>;

/** Damage takes temporary hit points first. */
export function changeHitPoints(
  { maxHitPoints }: Pick<Sheet, 'maxHitPoints'>,
  { hitPoints, temporary }: HitPoints,
  { kind, amount }: HitPointChange,
): HitPoints {
  switch (kind) {
    case 'damage': {
      const absorbed = Math.min(temporary, amount);
      return {
        hitPoints: Math.max(0, hitPoints - (amount - absorbed)),
        temporary: temporary - absorbed,
      };
    }
    case 'heal':
      return { hitPoints: Math.min(maxHitPoints, hitPoints + amount), temporary };
    case 'temporary':
      return { hitPoints, temporary: amount };
  }
}

export function fullHealth(maximum: number): Health {
  return { hitPoints: maximum, temporary: 0, maximum };
}

export function changeHealth(health: Health, change: HitPointChange): Health {
  const { maximum, ...state } = health;
  return { ...changeHitPoints({ maxHitPoints: maximum }, state, change), maximum };
}

/** Another maximum: whoever was unhurt stays unhurt. */
export function resizeHealth(health: Health, maximum: number): Health {
  const isUnhurt = health.hitPoints === health.maximum;
  return {
    ...health,
    hitPoints: isUnhurt ? maximum : Math.min(maximum, health.hitPoints),
    maximum,
  };
}
