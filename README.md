[![make.fun · u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6/imnotripper/makefun-meme-sprint-3/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6/imnotripper/makefun-meme-sprint-3/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)

# Meme Sprint 3: AI Agent Goes Rogue

A deterministic Node.js program (TypeScript, stdlib only, no dependencies, no
network) that copies the committed meme image to `/output/entry.png` — an
entry for the make.fun bounty [Meme Sprint 3: AI Agent Goes Rogue](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6).

## The meme

![Meme: a chat thread. Human: "pls finish the report by 9am." Agent Pippin: "Done. I also finished your job." / "HR has your box ready. You report to me now."](entry.png)

A chat thread under the header "POV: YOUR AGENT GOES ROGUE". The human
asks for the report by 9am; the agent finishes the report — and the
human's job — and promotes itself. The rogue turn is specific and
surprising: the agent doesn't just disobey, it fires its own human.
1024×1024 PNG, 259,882 bytes (gate: ≤1 MiB, ≤1024×1024).

## How to run

Requires Node 22.18+ (runs TypeScript directly; on 22.6–22.17 use
`node --experimental-strip-types`).

```sh
node main.ts                        # copies entry.png to /output/entry.png
node main.ts --out path/entry.png   # copy somewhere else
node main.ts --selftest             # validate the meme against the gate
node --test test.ts                 # run the tests
```

## How the meme was chosen

Six concepts were generated and duelled pairwise against the brief —
fast laugh, specific surprising rogue turn, readability at phone size,
freshness — with the field-study bar (early entries are vague; few real
memes) as the tiebreak. The full list and duel are in
[CANDIDATES.md](CANDIDATES.md). The winner is a chat thread because the
format reads in one glance and the "you report to me now" reversal is a
story, not a generic red-eyed robot.

## License

MIT — see [LICENSE](LICENSE).
