# boost-x-daily-20261212-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/tatoolsobed/boost-x-daily-20261212-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/tatoolsobed/boost-x-daily-20261212-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)

Entry for the Make.Fun bounty
[boost-x-daily-20261212-2000](https://make.fun/bounty/boost-x-daily-20261212-2000):
four quote posts by [@ChangchangL3](https://x.com/ChangchangL3) quoting
[@makefunai](https://x.com/makefunai), listed in `POSTS.json`:

- https://x.com/ChangchangL3/status/2131842632922051018
- https://x.com/ChangchangL3/status/2131842802036441494
- https://x.com/ChangchangL3/status/2131842951538204721
- https://x.com/ChangchangL3/status/2131843073164578908

Join Make.Fun with referral code `c2znqw98`: https://make.fun/r/c2znqw98

## How to run

Requires Node.js 22 (runs TypeScript directly, no build step, no
dependencies — only `node:fs` and `node:path`).

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `.`),
validates that it contains a `posts` array of 1–4 X status URLs
(`https://x.com/<handle>/status/<id>`, `twitter.com` also accepted) from a
single handle with no duplicate status ids, then copies the file
byte-for-byte to `POSTS.json` inside `MAKEFUN_OUTPUT_DIR` (default
`/output`). On success it prints nothing; on any error it prints
`main.ts: ...` to stderr and exits with status 1.

## License

MIT — see [LICENSE](LICENSE).
