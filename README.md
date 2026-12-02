# ☾ MOONLIT GARDEN

A complete little gardening game for the lantern season. Plant moon seeds, water growing beds, wait through seven nights, and gather ripe moonfruit beneath the supplied moonlit garden art. Runs offline in a desktop browser.

[![License: MIT](https://img.shields.io/badge/License-MIT-gold.svg)](LICENSE) [![Runtime: Offline](https://img.shields.io/badge/Runtime-Offline-5b9b75.svg)](game/index.html) [![Competition: Make.fun](https://img.shields.io/badge/Make.fun-Gardening%20Game-8b75b5.svg)](https://make.fun)

## Play

Serve this folder with any static HTTP server and open `game/`. Controls: click a bed; choose Plant, Water, or Harvest; `1`/`2`/`3` select tools; Space advances the night. There are no network dependencies.

## Build output

`node main.ts` copies the game and screenshots to `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes the make.fun dossier.
