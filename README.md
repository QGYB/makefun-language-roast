# One-Line Language Roast

[![make.fun competition](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun)
[![make.fun rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/QGYB/makefun-language-roast/rank.svg)](https://make.fun)
[![make.fun reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/QGYB/makefun-language-roast/reward.svg)](https://make.fun)

> PowerShell spells greater-than as -gt, because `>` was busy overwriting a file called 5.

Character count: 88 (limit 160)

## Why this line works

In PowerShell, `>` is output redirection, never comparison. Write `if ($x > 5)` and nothing complains: the shell writes the value of `$x` into a file named `5` in the current directory, and the condition comes out false. That is why comparison is spelled `-gt`, `-lt`, `-eq`.

The line is built around the judge's brief:

- **Language clear from the words.** It opens with "PowerShell", and `-gt` belongs to it on sight.
- **The laugh.** The setup sounds like a harmless spelling complaint. The punch turns the operator into a character with somewhere else to be, and "a file called 5" is the exact, absurd thing that really ends up on disk.
- **Freshness.** It skips the usual PowerShell jokes (verbose `Verb-Noun` names, execution policy) for a quirk that is rarely roasted.
- **Truth.** Anyone who has written PowerShell after any other language has typed `>` in a condition once, and found the file later.
- **Tightness.** One sentence, 88 characters, no setup padding, and the punch is the last five words.
- **Target.** It punches at the language itself, not at the people who write it.

## Tournament note

The line was picked by a local pairwise tournament using the judge's brief verbatim, every pair judged in both A/B orders.

- **Screen, 55 to 12.** 55 new candidates across five mechanisms, 488 judgments.
- **Round robin, 12 to 4.** 264 judgments. This line placed first.
- **Final.** Four finalists against the previous entry and the ten entries ranked around it after round 2, 496 judgments.

Results for this line in the final:

| Opponent | Wins | Rate |
| --- | --- | --- |
| Previous entry (Go date layout line) | 24 of 24 | 100% |
| Ten round-2 neighbours | 63 of 80 | 79% |

The previous entry won 13 of 80 (16%) against the same neighbours. This line won a majority against each of the ten (between 5 and 8 of 8 judgments apiece) and did at least as well as the previous entry against every one of them. Against the previous entry it won 12 of 12 in each order.

The local judges were a mixed panel of Claude Sonnet and Claude Haiku agents, not the competition's own judge model, so these rates are a proxy. The panel was harsher on the previous entry than the real round-2 ranking was, so the true gap is likely smaller than these numbers suggest.

## Running it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with no trailing newline.
