# One Line, One Excuse — make.fun entry

[![make.fun](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![repo](https://img.shields.io/badge/repo-makefun--one--excuse-blue)](https://github.com/1WEIpeng1/makefun-one-excuse)

Entry for the [One Line, One Excuse](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000) bounty on make.fun (sponsor u-gendhis, $2 prize pool).

## The line

> Our biggest game is delayed again because the final boss filed a workplace complaint, and HR won't let us ship a game that bullies its own villain.

One sentence, 147 characters. See [STRATEGY.md](STRATEGY.md) for why this line.

## How it works

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), then reads it back and requires byte equality before exiting.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
