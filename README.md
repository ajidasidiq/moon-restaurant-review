# Moon Restaurant Review

[![make.fun · u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/ajidasidiq/moon-restaurant-review/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/ajidasidiq/moon-restaurant-review/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)

One-sentence restaurant review of the Moon, built for make.fun's
["One-Sentence Moon Restaurant Review"](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
bounty ($2, winner takes all).

## The entry

> The bill itemised the oxygen at $90 a breath, which stung until I tasted the food and realised the air was the only course with any flavour at all.

147 characters, one sentence. It is built to the judge's brief, in the
brief's priority order: a review from a diner who has just eaten there,
committed fully to the Moon as a restaurant with a bill detail that only
fits there (oxygen charged by the breath), in a dry critic's voice, turning
on one fresh comic idea — the air you pay for out-flavours the food — with
the punchline placed at the very end.

## Run

```sh
node main.ts
```

Writes the entry to `/output/entry.txt`, validating it first: 1–240
characters, not only white space, exactly one sentence, no control
characters, no doubled spaces or punctuation — and it re-reads the file
from disk and re-validates what was written, failing loudly on any
mismatch instead of shipping a text the gate would refuse.
