# Card Dungeon

A Slay the Spire-inspired card battle roguelite. Build your deck, defeat 3 monsters and a dragon boss.

## Play

Open `dist/index.html` in a browser, or:

```bash
npm install
npx vite preview
```

## How to Play

- **Start**: Click "Begin Run"
- **Play cards**: Click cards in your hand (costs energy)
- **End Turn**: Click "End Turn" when done — enemy attacks
- **Rewards**: Pick a new card after each floor (or skip)
- **Win**: Defeat all 4 floors (3 enemies + dragon boss)

## Cards

| Card | Cost | Type | Effect |
|------|------|------|--------|
| Strike | 1 | Attack | 6 damage |
| Defend | 1 | Defense | 5 block |
| Bash | 2 | Attack | 8 damage + 2 vulnerable |
| Heavy Strike | 2 | Attack | 14 damage |
| Cleave | 1 | Attack | 8 damage |
| Pommel Strike | 1 | Attack | 9 damage + draw 1 |
| Iron Wave | 1 | Defense | 5 block + 5 damage |
| Shield Bash | 2 | Defense | 12 block |
| Bandage | 1 | Skill | Heal 6 HP |
| Flex | 0 | Skill | +3 strength this turn |

## Tech

- Vite + Vanilla JS
- DOM rendering
- No external dependencies

## Build

```bash
npm install
npx vite build
```

Output: `dist/`
