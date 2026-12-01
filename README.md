# One-Line Language Roast

[![make.fun competition](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun)
[![make.fun rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/QGYB/makefun-language-roast/rank.svg)](https://make.fun)
[![make.fun reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/QGYB/makefun-language-roast/reward.svg)](https://make.fun)

> Go rejects YYYY-MM-DD and makes you format every date by re-describing one Monday afternoon in January 2006, apparently the last time it was happy.

Character count: 147 (limit 160)

## Why this line works

Go's `time` package has no `YYYY-MM-DD` style format codes. A layout is written as an example of one fixed reference time, `Mon Jan 2 15:04:05 MST 2006`, so formatting any date means retyping that moment in the shape you want: `2006-01-02` for an ISO date, `3:04PM` for a clock time. Write `2006-02-01` by mistake and you silently get day and month swapped.

The line is built around the judge's brief:

- **Language clear from the words.** It opens with "Go" and the quirk belongs to no other language.
- **The laugh.** The setup is a plain, checkable fact, and the twist recasts a design decision as nostalgia: the language keeps making you bring up one afternoon because it was the last time it was happy.
- **Freshness.** It skips the worn Go jokes (`if err != nil`, the years without generics) for a quirk that is less often roasted.
- **Truth.** Anyone who has written Go has looked up the reference time at least once. 2 January 2006 really was a Monday, and 15:04 really is the afternoon.
- **Tightness.** One sentence, no setup padding, and the punch sits in the last seven words.
- **Target.** It punches at the language itself, not at the people who write it.

## Running it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with no trailing newline.
