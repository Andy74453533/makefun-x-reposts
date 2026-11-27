# makefun-x-reposts-02 — Kak's posts for make.fun

[![make.fun](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/Andy74453533/makefun-x-reposts/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/Andy74453533/makefun-x-reposts/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for the make.fun bounty [Get the most reposts and likes on make.fun's newest X posts](https://make.fun/bounty/makefun-x-reposts-02) — $500 shared by the top 50, deadline 28 November 2026, 14:30 WIB.

## How this entry works

The entry is Kak's own posts on X, from his public account [@andyidzihar](https://x.com/andyidzihar). Each post quotes, or replies directly to, a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai) (the pool: every @makefunai post from https://x.com/makefunai/status/2125053632605196760 on, plus every new one make.fun posts while entries are open).

Each post's own words carry make.fun and/or a tag of @makefunai, plus one of the entry's make.fun play codes. The house reads every post's reposts, quotes and likes from X through FxTwitter's public read, and the score is:

    score = 2 x reposts + 2 x quotes + likes, summed over all the posts

Views and replies are read and shown but move nothing. The top 50 scores share $500 (1st $100, 2nd $60, 3rd $30, 4th–10th $10, 11th–50th $6).

## What is in this repository

- `main.ts` — the program (Node 22, standard library only). It copies `POSTS.json` from the repository root to `/output/POSTS.json`, where the house reads it. That is all it does; nothing it writes about the posts is scored.
- `POSTS.json` — the list of the entry's X post addresses, `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`, up to 15 posts, one per make.fun pool post. It is filled with Kak's real post addresses once he posts them; until then it holds an empty list.
- `drafts.md` — the draft text for each post (kept in the working copy for Kak to post from; not part of the submitted entry).

## Rules each post follows

- Posted at or after the bounty opening (25 November 2026, 07:30 UTC) and before the deadline, from one public X account (@andyidzihar), kept public until the results are out.
- A quote (X's Repost button, then Quote) or a direct reply to the pool post itself — never a reply to someone else's reply, never a plain repost, never only a link to the pool post.
- One post per pool post; no post, and no X account, entered by another account first.
- No bought, botted or self-made engagement: no reposts, quotes or likes from the entrant's own or coordinated accounts, no engagement pods, no duplicate updates.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## Adding a post

When make.fun posts again, or Kak ties a post to another pool post: post it from @andyidzihar, add its address (X's Share button, then Copy link) to `POSTS.json`, and submit the whole list again. The last submission before the deadline counts, and only the posts it names.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai (https://x.com/makefunai).
