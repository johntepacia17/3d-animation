# Video Animation Style — "Stickman Cinematic" (the first two videos)

The reference style for the channel, taken from the first two Shorts:
- **Why Toxic Relationships Feel Like a Slot Machine** (`growkaz-stickman-studio/projects/toxic-slot-machine`)
- **Breadcrumbing: The Trick That Keeps You Waiting** (`growkaz-stickman-studio/projects/breadcrumbing`)

Use this file as the brief whenever a new video should "look like the first two".

---

## 1. The look in one paragraph
Hand-drawn-by-code 2D stick figures in **cinematic, moody vector sets**. Pure black figures with a thin **rim light** on the lit side, one **signature colour item** each (a tee, a cap, a dress). Low-key lighting with one strong light source per shot (window, lamp, phone glow, moon, sunset), soft glows, floating dust, gentle film grain and a vignette. Every shot has a slow camera move. Big giant-face close-ups for emotions, glowing labels for key words, blueprint diagrams for explanations, and a clean end card. Simple shapes, sophisticated light.

## 2. Format
| Setting | Value |
|---|---|
| Aspect | **9:16** vertical (YouTube Shorts) |
| Resolution | 1080 × 1920 |
| Frame rate | 24 fps |
| Length | ~45–60 s (one 150-wpm voiceover of ~130–150 words) |
| Colour style | **`sakura`** — plum shadows, rose-pink sky, peach key light, soft haze (the final look of both videos) |
| Alternatives | `ember` (crimson/charcoal, drama), `retro` (faded teal/mustard, history), `arctic` (icy teal, science) |

## 3. Characters (cast rules)
- Black stick figure, circle head, round-capped limbs, white dot eyes, simple mouth. Expressions change **on the beat of the words** (worried, sad, happy, confused, awe, smirk…).
- **Exactly one saturated signature item per recurring character**, identical in every shot:
  - **YOU** (the viewer, second-person narration): **blue tee `#3a6ea5`**
  - Friend / "someone who shows up": **yellow cap `#f2c21a`**
  - Antagonist / manipulator: dark outfit, half in shadow (e.g. crimson dress `#a8324a` + sunglasses, or trench + fedora)
  - Background people: plain ink, no colour item
- Rim light on every lit figure (`rim: { color: M.rim, dir }`), contact shadow on the floor, never floating.
- Faces are not lip-synced to the narrator.

## 4. Sets & lighting
- Reusable sets anchored to the ground line `GY = 0.68 × H` (keeps figures above the captions):
  - **Room** (window with city skyline, sofa, floor lamp) — `interiorCool` for lonely/night, `interiorWarm` for safe/happy, `golden` for tender.
  - **Night path / park** (moon, hills, tree silhouettes, fog, glowing path) — for journeys and "following" metaphors.
  - **Phone insert** (big phone in the middle of a blurred room) — chats, notifications, apps.
  - **Blueprint** (navy grid, line-art figures, gold highlights) — explanations, studies, "why it works".
- 60–75 % of the frame in dark mid-tones, 1–3 bright accents. Stage black figures in front of the brightest area.
- Mood follows the story: cold blue when things are bad, warm gold when they get better.
- Atmosphere in nearly every shot: dust motes, glows, fog, stars.

## 5. Shot vocabulary (per ~50 s video, ~20 shots, median 2–3 s)
1. **Establishing / medium shot** in a set, slow push-in (camera never static).
2. **Giant face close-up** (`bigFace`) for "you" moments and emotional beats, set blurred behind.
3. **Phone insert** for anything digital.
4. **Blueprint diagram** for studies and mechanisms (line figures, brain icon, bars **without invented numbers**).
5. **Metaphor shot** that shows the idea literally (slot reels of hearts, a crumb trail, a chain).
6. **Title moment** with a big glowing word (e.g. "BREADCRUMBING").
7. **End screen**: a short question in serif italic, comment bubble, Subscribe pill, the cast lined up, a centrepiece icon.

## 6. Text on screen
- **Glowing labels** (Fredoka, ALL CAPS, gold/cream/coral, with a dark outline and soft dark backing) at ~15–20 % from the top. One or two short labels at a time, never sentences.
- **Every label pops in on the exact spoken word** (`wordTime()` from the transcript), with a pop SFX.
- **Day/Week/Month cards** for timeline scripts.
- **Captions**: word-by-word, 3–4 words per group, current word highlighted **gold**, white words with a black outline, at ~79 % height. Caption groups break at punctuation and at scene cuts. Turn captions off on the end screen and on title cards.

## 7. Editing & timing
- Hard cuts by default; dip/fade for time jumps and the end card; a white flash for big reveals.
- **Cut on phrase boundaries ~0.1–0.2 s before the phrase starts.** Scene timing comes from the Whisper word timings aligned to the exact script (target ≥ 90 % match).
- Every number or claim the narrator says appears on screen at that moment.

## 8. Sound
- Generated music in mood sections that change at story turns (mystery → tension → dark → hopeful).
- SFX on actions and graphics: `pop`/`blip` for labels, `whoosh`/`swish` for moves, `ding` for realisations, `stinger`/`impact` for reveals, `phonebuzz`, `heartbeat`, `glitch` where they fit. Never more than ~2 cues at once.
- Ambience beds per set (`roomtone`, `wind`, `city`, `hum`).
- Mixed under the voice with ducking, normalised to **−14 LUFS**.

## 9. Writing rules that shape the visuals
- Second person ("you"), short spoken lines, a hook in the first 5 seconds, a twist near the end, a calm payoff, "Follow for more …" outro.
- Facts stay accurate and hedged ("one study", "surveys suggest"); no invented statistics on screen.
- Psychology / manipulation topics are framed for awareness and self-protection.

## 10. How to make one (pipeline)
Run from `growkaz-stickman-studio/`:
```powershell
python tools/new_project.py --name <slug> --voice "<voiceover.mp3>" --script <script.txt> --aspect 9:16 --resolution 1080p --title "<Title>" --captions
python tools/transcribe.py --project projects/<slug> --script projects/<slug>/input/script.txt --lang en --model small
```
1. Set `"style": "sakura"` in `projects/<slug>/config.json`.
2. Write `story/bible.md`, `scenes/cast.js`, `story/shots.json` (shots cut on phrase starts, music sections, SFX).
3. Reuse sets from earlier projects (`room.js`, `trail.js`, `phone.js`, `_fx.js`, `_util.js`) and write `scenes/shots/*.js`.
4. Check contact sheets: `node render.mjs --project projects/<slug> --sheet --scale 0.4`
5. Full render: `node render.mjs --project projects/<slug>`
6. Mix and mux: `python audio/mix.py --project projects/<slug>` → `projects/<slug>/out/<title>.mp4`
7. Thumbnail: a one-off shot rendered as a still (big hook text + the cast in a key moment).

---

### For contrast: the other style ("3D person-led")
Used for *What If You Used 100% of Your Brain?* and *What If Every World Leader Worked Only for the People?* — real 3D in Remotion + Three.js (`src/brain`, `src/leaders`): a capsule-built 3D person in a red hoodie in every scene, cold-to-gold lighting, faceless leaders, glowing props. Pick this only when a video should be 3D; the default channel look is the stickman style above.
