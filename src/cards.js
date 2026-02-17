// Card definitions for Card Battle Roguelite
// Each card has: id, name, cost, type, value, description

export const STARTER_DECK = [
  'strike', 'strike', 'strike', 'strike', 'strike',
  'defend', 'defend', 'defend', 'defend',
  'bash'
];

export const CARDS = {
  // --- Attack cards ---
  strike: {
    id: 'strike',
    name: 'Strike',
    cost: 1,
    type: 'attack',
    value: 6,
    description: 'Deal 6 damage.',
    rarity: 'starter'
  },
  bash: {
    id: 'bash',
    name: 'Bash',
    cost: 2,
    type: 'attack',
    value: 8,
    // Also applies 2 Vulnerable
    vulnerable: 2,
    description: 'Deal 8 damage. Apply 2 Vulnerable.',
    rarity: 'starter'
  },
  heavyStrike: {
    id: 'heavyStrike',
    name: 'Heavy Strike',
    cost: 2,
    type: 'attack',
    value: 14,
    description: 'Deal 14 damage.',
    rarity: 'common'
  },
  cleave: {
    id: 'cleave',
    name: 'Cleave',
    cost: 1,
    type: 'attack',
    value: 8,
    description: 'Deal 8 damage.',
    rarity: 'common'
  },
  pommelStrike: {
    id: 'pommelStrike',
    name: 'Pommel Strike',
    cost: 1,
    type: 'attack',
    value: 9,
    draw: 1,
    description: 'Deal 9 damage. Draw 1 card.',
    rarity: 'uncommon'
  },

  // --- Defense cards ---
  defend: {
    id: 'defend',
    name: 'Defend',
    cost: 1,
    type: 'defend',
    value: 5,
    description: 'Gain 5 Block.',
    rarity: 'starter'
  },
  ironWave: {
    id: 'ironWave',
    name: 'Iron Wave',
    cost: 1,
    type: 'defend',
    value: 5,
    // Also deals damage
    attackValue: 5,
    description: 'Gain 5 Block. Deal 5 damage.',
    rarity: 'common'
  },
  shieldBash: {
    id: 'shieldBash',
    name: 'Shield Bash',
    cost: 2,
    type: 'defend',
    value: 12,
    description: 'Gain 12 Block.',
    rarity: 'uncommon'
  },

  // --- Skill cards ---
  heal: {
    id: 'heal',
    name: 'Bandage',
    cost: 1,
    type: 'skill',
    value: 6,
    description: 'Heal 6 HP.',
    rarity: 'common'
  },
  flex: {
    id: 'flex',
    name: 'Flex',
    cost: 0,
    type: 'skill',
    // Gives +3 strength for this turn only
    strength: 3,
    value: 0,
    description: 'Gain 3 Strength this turn.',
    rarity: 'uncommon'
  }
};

// Reward pool: cards that can be offered after combat (exclude starters)
export const REWARD_POOL = Object.keys(CARDS).filter(
  id => CARDS[id].rarity !== 'starter'
);

/**
 * Pick N random unique cards from the reward pool
 */
export function getRewardChoices(count = 3) {
  const pool = [...REWARD_POOL];
  const choices = [];
  for (let i = 0; i < count && pool.length > 0; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    choices.push(pool.splice(idx, 1)[0]);
  }
  return choices;
}
