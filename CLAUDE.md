# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Remotion (4.0.545) + Three.js project for producing 3D animated videos. Three.js scenes are rendered through `@remotion/three` (`ThreeCanvas`, built on `@react-three/fiber`), and Remotion handles captions, audio and MP4 export. Windows / PowerShell environment; no git repo, no test suite, no linter.

## Commands

- `npm run studio` — Remotion Studio (live preview / scrubbing)
- `npm run render` — render composition `Scene` to `out/video.mp4`
- `npm run still` — render a single frame to `out/frame.png` (append `-- --frame=60` to pick a frame)
- `npm run transcribe -- public/voiceover.mp3` — Whisper transcription to `public/captions.json` (first run downloads whisper.cpp + `base.en` model into `whisper.cpp/`)
- `npm run typecheck` — `tsc --noEmit`
- Partial render for quick checks: `npx remotion render src/index.ts Scene out/test.mp4 --frames=0-29`

## Architecture

- `src/index.ts` registers `Root`; `src/Root.tsx` declares `<Composition>`s (currently one, id `Scene`, 1920x1080, 30fps, 150 frames). New videos = new compositions here, and the id is what render commands/scripts target.
- `src/Scene.tsx` composes the layers: a `ThreeCanvas` (3D) with `Captions` overlaid in the same `AbsoluteFill`. Audio goes in here too (`Audio` from `@remotion/media` + `staticFile()` from `public/`); currently only a commented-out example.
- `src/Captions.tsx` renders the active caption line from `{text, startMs, endMs}[]`. The sample caption list is hard-coded in `Scene.tsx` and is not yet wired to `public/captions.json` from the transcribe script (that file uses `@remotion/captions` format, which differs from `CaptionLine`).
- `remotion.config.ts` sets the `angle` OpenGL renderer, required for WebGL/Three.js to render correctly on export.

## Gotchas

- All 3D animation must be derived from `useCurrentFrame()`/`useVideoConfig()` (see `SpinningBox`). Never use `useFrame`, `Date`, or clocks — renders are frame-by-frame and non-deterministic motion will break.
- All `@remotion/*` packages and `remotion` are pinned to the exact same version (`--save-exact`); keep them in lockstep when upgrading or adding packages.
- `package.json` must be UTF-8 without BOM — PowerShell `Set-Content -Encoding utf8` adds a BOM that breaks Remotion's config loader. Write it with `[IO.File]::WriteAllText` and a no-BOM encoding, or use the Edit tool.
- ffmpeg is not installed system-wide; use Remotion's bundled one via `npx remotion ffmpeg ...`.
- npm reports esbuild's postinstall script as not approved (`npm install-scripts`); rendering works regardless.
