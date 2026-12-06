# eth-tomorrow-02

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/Wahyupurnomoaji21/eth-tomorrow-02/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/Wahyupurnomoaji21/eth-tomorrow-02/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

One short text entry for the make.fun bounty
[ETH Tomorrow: Sharpest Price Call Wins $3](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0):
a single sharp ETH price call for tomorrow, with a causal thesis and a
checkable invalidation level.

## The call

> ETH **$1,450** tomorrow. The $1,300 level did not hold — it was swept:
> ETH flushed to $1,254, then V-recovered and reclaimed $1,400 the same
> day. That sweep flushed leveraged longs and filled stop-loss liquidity
> below the round number, and the instant reclaim shows real spot buyers
> absorbed the flush instead of letting price accept below $1,300. With
> the flush sellers gone and momentum buyers chasing the reclaim, the path
> of least resistance is continuation toward $1,450. Wrong if ETH closes
> back below $1,350 — that means the reclaim was a dead-cat bounce, not
> absorption.

574 characters — inside the 600-character gate.

## Why $1,450

- **The sweep (6 Dec 2026, 16:41 WIB):** ETH traded at **$1,401.34**,
  up **+0.64% in 24h** (CoinGecko) — but the 24h range tells the story:
  low **$1,254**, high **$1,415.58**, 7d **-13.88%**. The $1,300 level
  that v1 assumed held was actually swept intraday.
- **The mechanism:** a flush below a round number fills stop-loss
  liquidity and flushes leveraged longs; the same-day reclaim above
  $1,400 shows spot buyers absorbed that supply instead of letting price
  accept below $1,300. The sellers from the flush are gone, so the next
  move is continuation, not another leg down.
- **Why not the v1 call:** v1 was built on $1,350.55 at 00:34 WIB with
  "bids held $1,300" — that premise is now false. v2 reads the market
  as it is at 16:41 WIB: swept, reclaimed, momentum up.
- **The invalidation is checkable:** a close back below $1,350 would
  prove the reclaim was a dead-cat bounce, not absorption, and the
  thesis is wrong.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/eth-tomorrow-02-out node main.ts
cat /tmp/eth-tomorrow-02-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
