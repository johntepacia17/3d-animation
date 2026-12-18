// Usage: npm run transcribe -- public/voiceover.mp3
// Installs whisper.cpp on first run, transcribes audio, writes public/captions.json
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import {
  installWhisperCpp,
  downloadWhisperModel,
  transcribe,
  toCaptions,
} from "@remotion/install-whisper-cpp";

const input = process.argv[2];
if (!input) {
  console.error("Usage: npm run transcribe -- <audio-or-video-file>");
  process.exit(1);
}

const whisperPath = path.join(process.cwd(), "whisper.cpp");
const model = "base.en";

await installWhisperCpp({ to: whisperPath, version: "1.5.5" });
await downloadWhisperModel({ model, folder: whisperPath });

// whisper.cpp needs 16kHz mono WAV. Remotion bundles ffmpeg.
const wav = path.join(process.cwd(), "whisper.cpp", "input.wav");
execFileSync(
  "npx",
  // quote paths: shell: true splits on spaces (the project folder has one)
  ["remotion", "ffmpeg", "-y", "-i", `"${input}"`, "-ar", "16000", "-ac", "1", `"${wav}"`],
  { stdio: "inherit", shell: true },
);

const result = await transcribe({
  model,
  whisperPath,
  whisperCppVersion: "1.5.5",
  inputPath: wav,
  tokenLevelTimestamps: true,
});
const { captions } = toCaptions({ whisperCppOutput: result });
fs.writeFileSync("public/captions.json", JSON.stringify(captions, null, 2));
console.log(`Wrote ${captions.length} captions to public/captions.json`);
