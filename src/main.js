// UI rendering for Card Battle Roguelite

import { createGame, startRun, playCard, endTurn, pickReward, skipReward } from './game.js';
import { CARDS } from './cards.js';
import { getEnemyIntent } from './enemies.js';
import './style.css';

const ENEMY_SPRITES = {
  slime: '\u{1F7E2}',
  goblin: '\u{1F47A}',
  skeleton: '\u{1F480}',
  dragon: '\u{1F409}'
};

let game = createGame();

function render() {
  const app = document.getElementById('app');

  switch (game.phase) {
    case 'title':
      app.innerHTML = renderTitle();
      break;
    case 'combat':
      app.innerHTML = renderCombat();
      break;
    case 'reward':
      app.innerHTML = renderReward();
      break;
    case 'gameover':
      app.innerHTML = renderEnd(false);
      break;
    case 'victory':
      app.innerHTML = renderEnd(true);
      break;
  }

  bindEvents();
}

// --- Title ---
function renderTitle() {
  return `
    <div class="title-screen">
      <h1>CARD DUNGEON</h1>
      <p>Build your deck. Defeat 3 monsters and a boss. Survive the dungeon.</p>
      <button class="btn" data-action="start">Begin Run</button>
    </div>
  `;
}

// --- Combat ---
function renderCombat() {
  const p = game.player;
  const e = game.enemy;
  const intent = getEnemyIntent(e);
  const hpPct = Math.max(0, (e.hp / e.maxHp) * 100);
  const playerHpPct = Math.max(0, (p.hp / p.maxHp) * 100);
  const floorLabel = game.floor < 3 ? `Floor ${game.floor + 1} / 4` : 'BOSS';

  // Energy orbs
  let energyOrbs = '';
  for (let i = 0; i < 3; i++) {
    energyOrbs += `<span class="energy-orb ${i < p.energy ? 'filled' : 'empty'}">${i < p.energy ? p.energy : ''}</span>`;
  }

  // Intent display
  const intentClass = intent.type === 'attack' ? 'intent-attack' : 'intent-defend';
  const intentIcon = intent.type === 'attack' ? '\u2694\uFE0F' : '\u{1F6E1}\uFE0F';
  const intentText = intent.type === 'attack'
    ? `${intentIcon} ${intent.label} (${intent.value} dmg)`
    : `${intentIcon} ${intent.label} (+${intent.value} block)`;

  // Hand cards
  const handHtml = game.hand.map((cardId, i) => {
    const card = CARDS[cardId];
    const canPlay = card.cost <= p.energy;
    const typeClass = `card-type-${card.type}`;
    return `
      <div class="card ${typeClass} ${canPlay ? '' : 'unplayable'}" data-action="play" data-index="${i}">
        <div class="card-header">
          <span class="card-name">${card.name}</span>
          <span class="card-cost">${card.cost}</span>
        </div>
        <span class="card-type">${card.type}</span>
        <span class="card-desc">${card.description}</span>
      </div>
    `;
  }).join('');

  // Log (last 5 entries)
  const logHtml = game.log.slice(-5).map(l => `<div class="log-entry">${l}</div>`).join('');

  return `
    <div class="combat">
      <div class="top-bar">
        <span class="floor-label">${floorLabel}</span>
        <div class="energy">${energyOrbs}</div>
      </div>

      <div class="enemy-area">
        <div class="enemy-sprite">${ENEMY_SPRITES[e.id] || '\u{1F47E}'}</div>
        <div class="enemy-name">${e.name}</div>
        <div class="hp-bar-container">
          <div class="hp-bar" style="width: ${hpPct}%"></div>
        </div>
        <div class="enemy-stats">
          <span class="stat-hp">HP: ${e.hp}/${e.maxHp}</span>
          ${e.block > 0 ? `<span class="stat-block">Block: ${e.block}</span>` : ''}
          ${e.vulnerable > 0 ? `<span class="stat-vulnerable">Vuln: ${e.vulnerable}</span>` : ''}
        </div>
        <div class="enemy-intent ${intentClass}">${intentText}</div>
      </div>

      <div class="player-area">
        <div class="player-stats">
          <span class="stat-hp">HP: ${p.hp}/${p.maxHp}</span>
          ${p.block > 0 ? `<span class="stat-block">Block: ${p.block}</span>` : ''}
          ${(p.strength + p.tempStrength) > 0 ? `<span style="color:#cc8844">Str: +${p.strength + p.tempStrength}</span>` : ''}
        </div>
        <div class="player-hp-bar-container">
          <div class="player-hp-bar" style="width: ${playerHpPct}%"></div>
        </div>
        <button class="btn btn-end-turn" data-action="endturn">End Turn</button>
      </div>

      <div class="hand">${handHtml}</div>

      <div class="deck-info">
        <span>Draw: ${game.drawPile.length}</span>
        <span>Discard: ${game.discardPile.length}</span>
        <span>Deck: ${game.deck.length} cards</span>
      </div>

      <div class="log">${logHtml}</div>
    </div>
  `;
}

// --- Reward ---
function renderReward() {
  const choicesHtml = game.rewardChoices.map((cardId, i) => {
    const card = CARDS[cardId];
    return `
      <div class="reward-card" data-action="reward" data-index="${i}">
        <span class="card-cost" style="margin: 0 auto 8px">${card.cost}</span>
        <div class="card-name">${card.name}</div>
        <span class="card-type">${card.type}</span>
        <div class="card-desc">${card.description}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="reward-screen">
      <h2>Victory! Choose a Card</h2>
      <div class="reward-choices">${choicesHtml}</div>
      <button class="btn btn-skip" data-action="skip">Skip Reward</button>
    </div>
  `;
}

// --- End (Victory / Game Over) ---
function renderEnd(isVictory) {
  const cls = isVictory ? 'victory' : 'gameover';
  const title = isVictory ? 'Dungeon Conquered!' : 'Defeated...';
  const desc = isVictory
    ? `You cleared all 4 floors with ${game.player.hp} HP remaining.`
    : `You fell on Floor ${game.floor + 1}. The dungeon claims another soul.`;

  return `
    <div class="end-screen ${cls}">
      <h1>${title}</h1>
      <p>${desc}</p>
      <button class="btn" data-action="restart">Try Again</button>
    </div>
  `;
}

// --- Event binding ---
function bindEvents() {
  document.querySelectorAll('[data-action]').forEach(el => {
    el.addEventListener('click', handleAction);
  });
}

function handleAction(e) {
  const el = e.currentTarget;
  const action = el.dataset.action;

  switch (action) {
    case 'start':
    case 'restart':
      game = createGame();
      startRun(game);
      break;
    case 'play': {
      const idx = parseInt(el.dataset.index, 10);
      const cardId = game.hand[idx];
      const card = CARDS[cardId];
      if (card.cost > game.player.energy) return;
      playCard(game, idx);
      break;
    }
    case 'endturn':
      endTurn(game);
      break;
    case 'reward':
      pickReward(game, parseInt(el.dataset.index, 10));
      break;
    case 'skip':
      skipReward(game);
      break;
  }

  render();
}

// Initial render
render();
