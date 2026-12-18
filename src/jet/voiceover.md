# How a Jet Engine Works — Voiceover Script (~45 s)

Pace: energetic, about 150 words per minute. Pause briefly where marked (/). The video is 45 s; the timings below are the target start of each line.

| Time | Scene | Line |
|------|-------|------|
| 0:00 | Hero shot | How does a jet engine push a 400-ton plane through the sky? |
| 0:05 | Cutaway | It all comes down to four steps: / suck, / squeeze, / bang, / blow. |
| 0:10 | 1 Suck | First, the giant fan pulls in more than a ton of air every second. |
| 0:16 | 2 Squeeze | Next, rows of compressor blades squeeze that air to forty times its pressure. |
| 0:22 | 3 Bang | Then fuel sprays in and ignites, burning hotter than molten lava. |
| 0:28 | 4 Blow | The hot gas spins a turbine, which drives the fan, then blasts out the back. |
| 0:34 | Twist | But here's the twist: most of the thrust comes from cold air the fan pushes around the core. |
| 0:40 | End card | Follow for more how it works. |

## Plain text (copy into a text-to-speech tool or read aloud)

How does a jet engine push a 400-ton plane through the sky?

It all comes down to four steps: suck, squeeze, bang, blow.

First, the giant fan pulls in more than a ton of air every second.

Next, rows of compressor blades squeeze that air to forty times its pressure.

Then fuel sprays in and ignites, burning hotter than molten lava.

The hot gas spins a turbine, which drives the fan, then blasts out the back.

But here's the twist: most of the thrust comes from cold air the fan pushes around the core.

Follow for more how it works.

## Syncing

Record or generate the audio, drop it in `public/voiceover.mp3`, then run `npm run transcribe -- public/voiceover.mp3` to get real word timings. Adjust `LINES` in `src/jet/timeline.ts` to match, and add `<Audio src={staticFile('voiceover.mp3')} />` to `JetEngine.tsx`.
