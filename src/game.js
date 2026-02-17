// Game state & logic for Card Battle Roguelite

import { CARDS, STARTER_DECK, getRewardChoices } from './cards.js';
import { FLOOR_ORDER, createEnemy, getEnemyIntent, advancePattern } from './enemies.js';

const HAND_SIZE = 5;
const MAX_ENERGY = 3;

export function createGame() {
  return {
    phase: 'title',       // title | combat | reward | gameover | victory
    floor: 0,             // 0-3 (0-2 = regular, 3 = boss)
    player: {
      hp: 60,
      maxHp: 60,
      block: 0,
      energy: MAX_ENERGY,
      strength: 0,         // bonus attack damage
      tempStrength: 0      // strength that expires at end of turn
    },
    deck: [...STARTER_DECK],
    hand: [],
    drawPile: [],
    discardPile: [],
    enemy: null,
    rewardChoices: [],
    log: [],
    turnCount: 0
  };
}

// --- Shuffle ---
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// --- Start a new run ---
export function startRun(game) {
  game.phase = 'combat';
  game.floor = 0;
  game.player = { hp: 60, maxHp: 60, block: 0, energy: MAX_ENERGY, strength: 0, tempStrength: 0 };
  game.deck = [...STARTER_DECK];
  game.hand = [];
  game.drawPile = [];
  game.discardPile = [];
  game.log = [];
  game.turnCount = 0;
  startCombat(game);
}

// --- Start combat on current floor ---
export function startCombat(game) {
  const enemyId = FLOOR_ORDER[game.floor];
  game.enemy = createEnemy(enemyId);
  game.hand = [];
  game.drawPile = shuffle([...game.deck]);
  game.discardPile = [];
  game.turnCount = 0;
  game.log = [`Floor ${game.floor + 1}: ${game.enemy.name} appears!`];
  startPlayerTurn(game);
}

// --- Start player turn ---
function startPlayerTurn(game) {
  game.player.energy = MAX_ENERGY;
  game.player.block = 0;
  game.turnCount++;
  drawCards(game, HAND_SIZE);
}

// --- Draw cards ---
function drawCards(game, count) {
  for (let i = 0; i < count; i++) {
    if (game.drawPile.length === 0) {
      if (game.discardPile.length === 0) break;
      game.drawPile = shuffle([...game.discardPile]);
      game.discardPile = [];
      game.log.push('Deck reshuffled.');
    }
    game.hand.push(game.drawPile.pop());
  }
}

// --- Play a card ---
export function playCard(game, handIndex) {
  if (game.phase !== 'combat') return false;

  const cardId = game.hand[handIndex];
  const card = CARDS[cardId];
  if (!card) return false;
  if (card.cost > game.player.energy) return false;

  game.player.energy -= card.cost;
  game.hand.splice(handIndex, 1);

  const totalStrength = game.player.strength + game.player.tempStrength;
  const vulnerableMult = game.enemy.vulnerable > 0 ? 1.5 : 1;

  if (card.type === 'attack') {
    const dmg = Math.floor((card.value + totalStrength) * vulnerableMult);
    dealDamageToEnemy(game, dmg);
    game.log.push(`You play ${card.name} for ${dmg} damage.`);
    if (card.vulnerable) {
      game.enemy.vulnerable += card.vulnerable;
      game.log.push(`${game.enemy.name} is Vulnerable for ${card.vulnerable} turns.`);
    }
  } else if (card.type === 'defend') {
    game.player.block += card.value;
    game.log.push(`You play ${card.name} gaining ${card.value} Block.`);
    if (card.attackValue) {
      const dmg = Math.floor((card.attackValue + totalStrength) * vulnerableMult);
      dealDamageToEnemy(game, dmg);
      game.log.push(`${card.name} also deals ${dmg} damage.`);
    }
  } else if (card.type === 'skill') {
    if (card.value > 0) {
      game.player.hp = Math.min(game.player.maxHp, game.player.hp + card.value);
      game.log.push(`You play ${card.name} healing ${card.value} HP.`);
    }
    if (card.strength) {
      game.player.tempStrength += card.strength;
      game.log.push(`You play ${card.name} gaining ${card.strength} temporary Strength.`);
    }
  }

  if (card.draw) {
    drawCards(game, card.draw);
    game.log.push(`Draw ${card.draw} card(s).`);
  }

  // Check enemy death
  if (game.enemy.hp <= 0) {
    game.log.push(`${game.enemy.name} defeated!`);
    onEnemyDefeated(game);
    return true;
  }

  game.discardPile.push(cardId);
  return true;
}

// --- Deal damage to enemy (respects block) ---
function dealDamageToEnemy(game, dmg) {
  if (game.enemy.block > 0) {
    const absorbed = Math.min(game.enemy.block, dmg);
    game.enemy.block -= absorbed;
    dmg -= absorbed;
  }
  game.enemy.hp = Math.max(0, game.enemy.hp - dmg);
}

// --- End player turn, do enemy turn ---
export function endTurn(game) {
  if (game.phase !== 'combat') return;

  // Remove temp strength
  game.player.tempStrength = 0;

  // Discard hand
  game.discardPile.push(...game.hand);
  game.hand = [];

  // Enemy turn
  enemyTurn(game);

  // Check player death
  if (game.player.hp <= 0) {
    game.phase = 'gameover';
    game.log.push('You have been defeated...');
    return;
  }

  // Next player turn
  startPlayerTurn(game);
}

// --- Enemy turn ---
function enemyTurn(game) {
  const intent = getEnemyIntent(game.enemy);
  game.enemy.block = 0; // reset enemy block each turn

  if (game.enemy.vulnerable > 0) {
    game.enemy.vulnerable--;
  }

  if (intent.type === 'attack') {
    let dmg = intent.value;
    // Apply damage to player (respects player block)
    if (game.player.block > 0) {
      const absorbed = Math.min(game.player.block, dmg);
      game.player.block -= absorbed;
      dmg -= absorbed;
    }
    game.player.hp = Math.max(0, game.player.hp - dmg);
    game.log.push(`${game.enemy.name} uses ${intent.label} for ${intent.value} damage.`);
  } else if (intent.type === 'defend') {
    game.enemy.block += intent.value;
    game.log.push(`${game.enemy.name} uses ${intent.label} gaining ${intent.value} Block.`);
  }

  advancePattern(game.enemy);
}

// --- Enemy defeated: go to reward or victory ---
function onEnemyDefeated(game) {
  if (game.floor >= FLOOR_ORDER.length - 1) {
    game.phase = 'victory';
    game.log.push('You have conquered the dungeon!');
  } else {
    game.rewardChoices = getRewardChoices(3);
    game.phase = 'reward';
  }
}

// --- Pick a reward card ---
export function pickReward(game, choiceIndex) {
  if (game.phase !== 'reward') return;
  const cardId = game.rewardChoices[choiceIndex];
  if (cardId) {
    game.deck.push(cardId);
    game.log.push(`Added ${CARDS[cardId].name} to your deck.`);
  }
  // Heal 15% between floors
  const healAmt = Math.floor(game.player.maxHp * 0.15);
  game.player.hp = Math.min(game.player.maxHp, game.player.hp + healAmt);
  game.log.push(`Healed ${healAmt} HP between floors.`);

  game.floor++;
  game.phase = 'combat';
  startCombat(game);
}

// --- Skip reward ---
export function skipReward(game) {
  if (game.phase !== 'reward') return;
  const healAmt = Math.floor(game.player.maxHp * 0.15);
  game.player.hp = Math.min(game.player.maxHp, game.player.hp + healAmt);
  game.log.push(`Healed ${healAmt} HP between floors.`);
  game.floor++;
  game.phase = 'combat';
  startCombat(game);
}
