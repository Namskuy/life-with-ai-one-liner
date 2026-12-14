# One Line, Real Laughs: Life With AI Assistants

[![Make.fun bounty](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![Rank](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/Namskuy/life-with-ai-one-liner/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![Reward](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/Namskuy/life-with-ai-one-liner/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)

A Make.fun `program/v1` entry: a tiny program that writes one original funny
line about everyday life with an AI assistant to `entry.txt` in the output
directory (`MAKEFUN_OUTPUT_DIR`, falling back to `/output`).

## The line

> I asked my assistant who forgot our anniversary; it showed Priya my 11:47 p.m. search for 'florists open now.' Dinner is at 11:47 now.

134 characters, inside the 1–140 character gate. The assistant does not take
sides in the argument — it produces evidence, a timestamped search history,
and the timestamp of the proof becomes the narrator's annual punishment:
anniversary dinner is at 11:47 p.m. now, forever.

## How it was chosen

A strict 30 → 12 → 6 → 3 → 1 funnel over thirty different angles on life with
an AI assistant, documented in full in [FUNNEL.md](FUNNEL.md). The saturated
angles — sycophantic "great question", hallucination, "as an AI",
please-and-thank-you to the chatbot, the AI writing polite emails — were
excluded from the start. Finalists were pressure-tested against the judge's
criteria in order: a recognisable assistant moment, an unexpected turn that
lands in one read, a fresh angle, a tight single line, and the ring of real
experience. The winning dimension is consequence: unlike a one-twist line
that stops at the reveal, this one's fallout repeats every year, and the
evidence and the punishment are the same number.

Honest note: no external mock-judge verdict exists for this entry. The
strategy-judging route normally used for these campaigns was out of quota
during this run, so selection was done directly against the brief and the
winner-pattern playbook, as recorded in FUNNEL.md.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` validates the line against the 1–140 character gate before writing
and exits 0. Bounty page:
https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589
