// Enemy definitions for Card Battle Roguelite
// intent: what the enemy plans to do each turn (cycles through pattern)

export const ENEMIES = {
  slime: {
    id: 'slime',
    name: 'Slime',
    hp: 28,
    pattern: [
      { type: 'attack', value: 5, label: 'Tackle' },
      { type: 'attack', value: 8, label: 'Slam' },
      { type: 'defend', value: 3, label: 'Harden' }
    ]
  },
  goblin: {
    id: 'goblin',
    name: 'Goblin',
    hp: 24,
    pattern: [
      { type: 'attack', value: 7, label: 'Stab' },
      { type: 'attack', value: 4, label: 'Scratch' },
      { type: 'attack', value: 10, label: 'Frenzy' }
    ]
  },
  skeleton: {
    id: 'skeleton',
    name: 'Skeleton',
    hp: 36,
    pattern: [
      { type: 'defend', value: 6, label: 'Shield Up' },
      { type: 'attack', value: 11, label: 'Bone Slash' },
      { type: 'attack', value: 6, label: 'Rattle' }
    ]
  },
  dragon: {
    id: 'dragon',
    name: 'Dragon',
    hp: 70,
    pattern: [
      { type: 'attack', value: 8, label: 'Claw' },
      { type: 'defend', value: 8, label: 'Scale Armor' },
      { type: 'attack', value: 15, label: 'Fire Breath' },
      { type: 'attack', value: 10, label: 'Tail Whip' }
    ]
  }
};

// Floor order: 3 regular enemies + boss
export const FLOOR_ORDER = ['slime', 'goblin', 'skeleton', 'dragon'];

/**
 * Create a fresh enemy instance from definition
 */
export function createEnemy(enemyId) {
  const def = ENEMIES[enemyId];
  return {
    ...def,
    maxHp: def.hp,
    block: 0,
    vulnerable: 0,
    patternIndex: 0
  };
}

/**
 * Get the current intent for an enemy
 */
export function getEnemyIntent(enemy) {
  return enemy.pattern[enemy.patternIndex % enemy.pattern.length];
}

/**
 * Advance enemy pattern to next move
 */
export function advancePattern(enemy) {
  enemy.patternIndex = (enemy.patternIndex + 1) % enemy.pattern.length;
}
