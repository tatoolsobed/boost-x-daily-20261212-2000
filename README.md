# boost-x-daily-20261212-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/tatoolsobed/boost-x-daily-20261212-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/tatoolsobed/boost-x-daily-20261212-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)

Entry for the Make.Fun bounty [boost-x-daily-20261212-2000](https://make.fun/bounty/boost-x-daily-20261212-2000).

## About

This entry boosts @makefunai on X with four quote posts published by
[@ChangchangL3](https://x.com/ChangchangL3), each quoting a post from
@makefunai:

- https://x.com/ChangchangL3/status/2131842632922051018
- https://x.com/ChangchangL3/status/2131842802036441494
- https://x.com/ChangchangL3/status/2131842951538204721
- https://x.com/ChangchangL3/status/2131843073164578908

The four quote URLs are listed in `POSTS.json`.

Referral: `c2znqw98` — https://make.fun/r/c2znqw98

## Run

Requires Node.js 22 (native TypeScript support, no dependencies):

```sh
node main.ts
```

`main.ts` reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `.`),
validates that it holds 1–4 X status URLs from a single handle with no
duplicate status ids, and copies the file byte-for-byte to
`MAKEFUN_OUTPUT_DIR` (default `/output`) as `POSTS.json`. On any error it
prints `main.ts: ...` to stderr and exits with status 1; on success it
prints nothing.

## License

MIT — see [LICENSE](LICENSE).
