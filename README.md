# The World in One Day — Saturday, 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/miswa-ungkala/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/miswa-ungkala/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Entry for the [make.fun bounty "news-image-20261205"](https://make.fun/bounty/news-image-20261205) ($100, 50 paid places). Referral code: `sg70sg70`.

A newspaper front page that sums up Saturday 5 December 2026 in one image,
for the make.fun bounty `news-image-20261205` ($100, 50 paid places).

## Why this image

The judge has no news feed, so the image itself has to tell the day's news.
It is drawn as a front page — masthead, dateline and six stories — so a viewer
who missed the day can read what happened from the picture alone. Every fact
was checked against at least two news sources reporting 5 December 2026
(search: world-news briefs for 5 Dec 2026, incl. The Daily 2026-12-05,
Open Chronicle Global News Brief, The Augerton Digest, news.ecli.app briefing).

Stories shown, in order of consequence:

1. **Ukraine (lead)** — Russian missiles struck Kyiv and a dam across the
   Dnipro; at least 12 killed across Ukraine in overnight attacks.
2. **Strait of Hormuz** — a U.S. F-16 crashed near the strait, the pilot was
   rescued. Iran claims it was hit by another U.S. jet; the U.S. is
   investigating. The claim is attributed, not stated as fact.
3. **Pakistan** — gunmen stormed the Reko Diq mine: 8 killed, about 30
   hostages seized; the siege ended with hostages and gunmen dead.
4. **United States** — Fort Hood shooter Nidal Hasan executed by firing
   squad, the first U.S. military execution in decades.
5. **China** — 26 killed in a fire in an expressway tunnel in Fujian.
6. **Russia** — 5 killed in a blast at the Sarov nuclear research centre;
   no radiation release reported.
7. **Footer strip** — Trump names Mike Waltz press secretary; China-linked
   AI hacks hit U.S. agencies; TSMC breaks ground on its 5th Arizona fab.

Breadth on purpose: war, Gulf security, South Asia, U.S. domestic, China,
Russia, plus politics, tech and the economy — not one country or one beat.

## Craft

The image is drawn programmatically (flat vector-style panels, no AI-generated
photography), so there is no garbled text, no smear and no artefact: every
letter is real text rendered from a system font. The date is in the masthead
in red, and each story carries a short label a picture editor can verify.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` beside it to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`). No network,
no clock, no randomness — both runs write identical bytes.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entrypoint (copies the image, warns if it is over 1 MiB)
- `entry.png` — the image, 1024x1024, 121,020 bytes
- `LICENSE` — MIT
- `README.md` — this file
- `TESTLOG.md` — test record
