# Santal 33 at the Kitchen Table — A Beginner's Perfume Recipe

[![make.fun · u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![make.fun rank](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/ttksdhz/santal-33-kitchen-recipe/rank.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![make.fun reward](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/ttksdhz/santal-33-kitchen-recipe/reward.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)

A beginner DIY perfume recipe inspired by the notes of Le Labo Santal 33
(sandalwood, cardamom, iris, violet, ambrox, leather, papyrus and cedar),
written as a small deterministic program for the
[make.fun bounty](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce).

The recipe gives grams per ingredient for a 100 g batch (the amounts sum to
exactly 100 g), simple mixing and maceration steps, a two-week curing time,
and a clear patch-test safety warning — everything a first-time maker needs
at the kitchen table.

## How to run

Requires Node 22 or later. No dependencies to install.

```sh
node main.ts
```

This writes the recipe to `/output/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set) and prints it.

## Files

- `main.ts` — entry point: loads the generator, validates the entry is
  1–1000 characters, and writes it to `entry.txt`.
- `generator.js` — deterministic `generateEntry()` returning the recipe text.
- `submission.txt` — the exact recipe text the program produces.
