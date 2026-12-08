# One-Line Memecoin Pitch

[![One-Line Memecoin Pitch](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![Rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/fynix39/one-line-memecoin-pitch/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![Reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/fynix39/one-line-memecoin-pitch/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

An entry for the [One-Line Memecoin Pitch](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
bounty on [make.fun](https://make.fun): invent a memecoin that does not exist
and sell it in a single funny sentence, with a completely straight face.

## The pitch

> FinePrintCoin: the coin nobody read and everybody accepted, now the proud
> owner of your house, your car, and every signature you never read.

## How it works

`main.ts` (Node 22, standard library only) writes that one line to
`/output/entry.txt`. No network, no environment secrets, no randomness — the
same 140 ASCII characters on every run. A validation guard refuses to write
anything outside the gate (UTF-8, 1–160 characters, not only whitespace).

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
- `.makefun/owner.json` — claim file naming the entry wallet
