#!/usr/bin/env node
import { buildMotionCue, buildMcpJsonRpcRequest, MOTION_PRESETS } from '../src/index.mjs';

const args = process.argv.slice(2);
if (args.includes('--list')) {
  for (const p of Object.values(MOTION_PRESETS)) {
    console.log(`${p.id.padEnd(18)} | ${p.recommendedAspect} | ${p.label}`);
  }
  process.exit(0);
}

const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
};

const cue = buildMotionCue({
  presetId: getArg('--preset', 'portrait_smile'),
  subject: getArg('--subject', 'portrait selfie'),
  aspect: getArg('--aspect', '9:16'),
  durationSec: Number(getArg('--duration', '10')),
  includeAudio: !args.includes('--silent'),
  customNote: getArg('--note', ''),
});

if (args.includes('--mcp')) {
  console.log(JSON.stringify(buildMcpJsonRpcRequest(cue), null, 2));
} else {
  console.log(JSON.stringify(cue, null, 2));
}
