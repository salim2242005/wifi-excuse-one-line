# Wi-Fi Excuse, One Line

[![Competition](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/competitions/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/salim2242005/wifi-excuse-one-line/rank.svg)](https://make.fun/competitions/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/salim2242005/wifi-excuse-one-line/reward.svg)](https://make.fun/competitions/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

Entry for the make.fun bounty [The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef).

## What it does

`main.ts` writes one funny line — the router's own excuse for dropping the
connection — to `/output/entry.txt` as UTF-8. The line is 164 characters,
inside the 1–200 character gate: a denial, a flirting microwave on the same
frequency, blinking lights, playing dead, and the meeting taking the fall.

## Run

```sh
mkdir -p /output
node --experimental-strip-types main.ts   # or any TypeScript runner
cat /output/entry.txt
```

Output is deterministic: every run writes the exact same bytes.
