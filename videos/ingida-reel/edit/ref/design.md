# Reference design DNA — "What if" Director showcase (screen recording of an Instagram post)

Source: ScreenRecording_11-27-2026 22-50-43_1.MP4 (886x1920 HEVC 60 fps, 39.0 s). The film itself is a 16:9 video
letterboxed inside the Instagram UI (crop 886x498 at y=614). Reference-only: never ship any of its frames, UI, logos or sound.
Eye-measured from 1 f/s and 4 f/s contact sheets; ref_analyze.py not run yet (needs opencv).

## Structure (~39 s, one continuous camera, no hard cuts)
| t (s) | Beat | Technique |
|---|---|---|
| 0–2 | "What if" rises out of a dusk sky over desert dunes | soft tilt + word rise with de-blur |
| 2–3 | pull back: the dunes were the screen of a laptop on a desk by the sea | zoom-out reveal through a screen |
| 3–4 | dive into the screen, prompt being typed ("could make videos like mine") | dive into screen, typed text, camera follows caret |
| 4–6 | white/lavender page: "Not an editor," strike-through, "Not a team," | kinetic type, strike-through in accent colour |
| 6–9 | "just this." + "A skill file." with a file card over a sky; card flies into a laptop floating above clouds | card enters from right, file falls into laptop |
| 9–12 | dive into the laptop: prompt typed, sent | dive + type + send click |
| 12–20 | blue liquid-glass world: notification, search bar, list, "just like this", slider card, pill buttons | glass UI elements morph one into the next |
| 20–22 | calendar strip "31 1 2 [3D] 4 5" with a red dot, chip "camera move" | swipe/scroll with a focus element |
| 22–24 | white orb, tab bar VIDEO · SMOOTH · TRANSITIONS, search "kinetic type" | morph of one object into the next |
| 24–28 | desktop app window, then a dock of app icons sliding, one icon lifted out | swipe through UI |
| 28–31 | laptop over a sea of clouds: "Every frame you just watched" words around it | words placed around the object in 3D space |
| 31–33 | warm voxel/lamp desk: "came from one file." | pull back into a new world |
| 33–36 | cork board: notes slap on, red pins + string, "NO WAY." stamp | physical-board world, camera moves over notes |
| 36–39 | phone with the comment thread on white: "Want it?" CTA | phone flies in, comment typed |

## Palette and type
- Dusk sky (lavender→peach), ink on lavender white, electric blue/violet glass world, warm orange cork, white end card.
- Accent: coral/red (strike-through, "this.", "file.", 3D badge, stamp).
- Type: bold grotesk sans (Helvetica Now-like), mixed case, one accent word in colour per line.

## Motion signature
- Every scene change is the camera moving THROUGH an object (screen, card, laptop) or ONE element morphing into the next.
- Motion blur on fast moves; words land with a soft de-blur + slight rise; nothing holds still.
- Pacing: a new beat every ~1–2 s.

## What can't be rebuilt 1:1 for ingida (and won't be)
- The sky/desert/cloud photos and the voxel room: replaced with code-built brand worlds (no AI images, per user).
- Third-party UI (macOS dock, Instagram, Claude): replaced with ingida's own wallet UI drawn in code.
