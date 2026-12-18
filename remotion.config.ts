import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Needed so Three.js (WebGL) renders correctly during video export.
Config.setChromiumOpenGlRenderer("angle");
