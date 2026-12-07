# HodHod home feed demo

A 70-second walkthrough of every move a shopper can make from the HodHod home feed (the "showroom"), built from the showroom wireframes. It's for the build team: watch the video for the behaviour, read the code for exact timings and positions.

- **Video:** `home-feed-demo.mp4` (add it to this folder)
- **Live version:** https://claude.ai/artifact/G8eZDXXh4n8rDmsm4hiSnH
- **Status:** concept mock, Dec 2026. Not production code.

## The moves

| # | Scene file | Length | What it shows |
|---|---|---|---|
| — | `scene-open.js` | 4 s | Title. The feed opens on the first brand room's cover. |
| — | `scene-cover.js` | 6.5 s | Parts of a room cover: search, room dots (1 of 8), "In your feed because…", next brand's edge, genie button. |
| 1 | `scene-walk.js` | 8 s | **Scroll down** inside a room: one piece at a time, progress bar fills. |
| 2 | `scene-act.js` | 6 s | **Tap** heart, save, View piece. |
| 3 | `scene-swipe.js` | 6.5 s | **Swipe sideways** (or tap "Skip to [brand]"): next room slides in from the right. |
| 4 | `scene-end.js` | 9 s | **End of a room:** steer bubbles, then pull past the end until the ring fills; next room slides in from the right. |
| 5 | `scene-genie.js` | 7.5 s | **Tap the genie:** sheet opens already knowing the piece on screen. |
| 6 | `scene-all.js` | 5.5 s | **See all:** grid of the brand's pieces, Follow, Brand story. |
| — | `scene-gift.js` | 6 s | Gift room, around room 4, when someone in People has an occasion soon. |
| — | `scene-caught.js` | 6 s | All caught up: gifts, then the genie, then more rooms by category. |
| — | `scene-recap.js` | 5 s | The four core gestures. |

## Gesture rules shown

- Vertical scroll = move through one brand room (scrollytelling).
- Horizontal swipe = move between brand rooms. Rooms always arrive from the right.
- Overscroll past the last piece = rubber-band plus a ring that fills; release past the threshold to go to the next room, release early to spring back.
- The genie button is on every screen.

Ranking and feed rules are in the "HodHod — Showroom Feed: Recommendation Logic" doc; screen-by-screen journeys are in "HodHod — User Journeys".

## Files

- `modules/shared.js`: the phone frame, header, nav, strip, genie button, finger, callouts and piece drawings, shared by every scene. `W.P(x, y)` converts a point on the 390 × 844 phone screen to stage pixels.
- `modules/scene-*.js`: one file per scene. Each has `init` (builds the screen) and `render(t)` (sets everything from `t`, seconds since the scene started). Timings in `render` are the exact moments each gesture happens.
- `modules/base.css`: colours, type and the product UI classes (`u-*`).
- `modules/score.js`: music and gesture sound effects.
- `modules/scenes.json`: scene order, lengths and descriptions.
- `assets/`: HodHod bird mark, colour and white.

These files run inside the Motion player in Claude (they use its `kit` API), so they won't run standalone. They're here as a precise reference for layout, timing and copy.

## Placeholders

Not real data: Salma and Nadine (shoppers), Brand A/B/C and their gift items and prices, the "Jacket" and "Hoodie" names, and the product drawings (stand-ins for vendor photos). Barraserb and Up-fuse names, tagline and prices come from the earlier showroom prototype video.

