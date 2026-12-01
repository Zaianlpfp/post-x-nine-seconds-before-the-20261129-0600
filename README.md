# Nine seconds before the deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Zaianlpfp/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Zaianlpfp/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A 13-second video for the [$100 make.fun bounty](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
"post-x-nine-seconds-before-the-20261129-0600" (top 50 share $100; 1st $20).
Deadline 1 Dec 2026 13:00 WIB; results ~15 Dec 2026.

## The video — `nine-seconds.mp4` (1920x1080, 13.0 s, H.264 + AAC)

A real-time countdown, 9 to 0, over the last seconds before a make.fun
contest closes:

- **0–9 s:** a giant numeral ticks down once a second (with a tick sound)
  while entries land one by one on a live leaderboard on the right; the
  stakes stay on screen the whole time: **$100 on the line — top 50 share it**.
- **8 s:** the last entry lands — **daglog-ai**, a 9-second video about the
  last 9 seconds.
- **9–10.5 s:** the numeral hits **0** and a **LOCKED** stamp lands; the board
  is final.
- **10.5–13 s:** make.fun's referral end card (the press pack's 16:9
  transparent card, used as-is, fetched from
  https://make.fun/press/manifest.json — sha256 verified) washes over the
  clip, with our referral code **vdteqqjz** typed into its field
  (JetBrains Mono Bold, ink #191419).

The video was made in this session with ffmpeg + PIL: every frame was drawn
and rendered here, then the official end card was laid over the last 2.5 s
following the press pack's own ffmpeg recipe (blur 28 px, saturation 0.35,
easing in over 0.8 s).

## The post is the entry

Places go by the post's score: views + 10 x (likes + reposts + quotes +
replies), read after the deadline. `POST.json` holds the post's address —
it still has the placeholder; it is filled in after the video is posted
from @zainalbryan (see `POSTING.md` for the exact text and steps).

## Files

- `nine-seconds.mp4` — the finished video
- `main.ts` — copies `POST.json` to `/output` (Node 22, standard library only)
- `POST.json` — the X post's address (placeholder until posted)
- `POSTING.md` — the exact post text and step-by-step posting instructions

## Run the program

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Status

Submit-ready (video + repo verified), NOT submitted: posting to X and
submitting are Kinasih's call — the make.fun API key on this VM is expired
and the new key lives only on his laptop.
