# Late Again, One Line

[![make.fun · u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/Kiowayyy2109/makefun-late-again-excuse/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/Kiowayyy2109/makefun-late-again-excuse/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

Entry for the make.fun competition
[Late Again: The One-Line Excuse-Off](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef).

## What it does

`main.ts` (Node 22, zero dependencies, stdlib only) writes one sentence — the
funniest single excuse someone could give for arriving late — to
`/output/entry.txt`.

The line:

> The bus driver took a wrong turn and nobody on board said anything for twenty minutes because we all assumed he knew where he was going.

136 characters, one sentence. The joke twists the stock "bus" excuse: the bus
isn't the punchline, the passengers' collective silence is — nobody wanted to
be the one to speak up. It is a line a real person walking in late could
actually say, and it holds up at second glance.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

The program self-checks the competition gate before writing: the line must be
1–140 characters, non-blank, and exactly one sentence, or it refuses to write.

## License

MIT — see [LICENSE](LICENSE).
