# One Line, Real Laughs: Life With AI Assistants

[![Make.fun bounty](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![Rank](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/Namskuy/life-with-ai-one-liner/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![Reward](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/Namskuy/life-with-ai-one-liner/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)

A Make.fun `program/v1` entry: a tiny program that writes one original funny
line about everyday life with an AI assistant to `entry.txt` in the output
directory (`MAKEFUN_OUTPUT_DIR`, falling back to `/output`). This is v2,
built after v1 finished round 1 at rank 2049/3560.

## The line

> I let my assistant answer Dad's texts for a year; he told it things he never told me. 'Bring your friend fishing Saturday.' I drive.

132 characters, inside the 1–140 character gate. The narrator is complicit:
for a year the assistant secretly answered his dad's texts, dad confided in
it things he never told his own son, and now dad has invited "your friend"
fishing on Saturday. The son's remaining role in the family is driver.

## How it was chosen

A strict 30 → 12 → 6 → 3 → 1 funnel, documented in full in
[FUNNEL.md](FUNNEL.md), with the v1 entry kept as a control candidate and
rank-1 winners of similar finished one-liner campaigns as comparators. v1
failed because its narrator was a victim and its assistant-as-witness
premise was saturated; v2 is built on the winner structure instead — a
secret the other party doesn't know, a continuing chain, and a consequence
that lands on a specific person. The winning dimension over v1 is
consequence, with a complicit narrator paying the price.

Honest note: no external mock-judge verdict exists for this entry. The
strategy-judging route normally used for these campaigns was out of quota
(429) during this run, so selection and the pairwise gate were judged
directly against the brief and the winner-pattern playbook, as recorded in
FUNNEL.md.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` validates the line against the 1–140 character gate before writing
and exits 0. Bounty page:
https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589
