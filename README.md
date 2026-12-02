# ☾ MOONLIT GARDEN

A moonlit four-season gardening game. Plant moonfruit and starbeans, water from the well, shoo away firefly pests, gather ripe crops, then sell your basket for coins and fresh seeds. The Spring → Summer → Autumn → Winter calendar changes the garden tint and highlights each crop's favorite growing seasons. Playable offline in a desktop browser.

[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200) [![Rank](https://make.fun/badge/best-gardening-game-20261201-2200/chuck147147/best-gardening-game-20261201-2200/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200) [![Reward](https://make.fun/badge/best-gardening-game-20261201-2200/chuck147147/best-gardening-game-20261201-2200/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)

## Play

Serve this folder with any static HTTP server and open `game/`. Choose a crop packet, click an empty bed to plant, Water then click a bed, Harvest a ripe bed, refill the can at the well, sell the harvest for coins and seeds, and click pests to shoo them. Advance through four nights per season. A crop harvested in its favorite season earns two extra market coins. The final winter night shows the year-end summary. Keyboard shortcuts: `1` moonfruit, `2` starbean, `3` water, `4` harvest, `5` shoo, `Space` next night.

## Build output

`node main.ts` copies the game and screenshots to `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes the make.fun dossier.
