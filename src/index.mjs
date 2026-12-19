export const MOTION_PRESETS = {
  portrait_smile: {
    id: 'portrait_smile',
    label: 'Portrait Smile & Natural Blink',
    camera: 'subtle 3% handheld push-in',
    subjectMotion: 'gentle smile, natural eye blink at 2.4s, soft head turn 6 deg right',
    audioCue: 'warm room tone with quiet candid laugh',
    defaultDurationSec: 10,
    recommendedAspect: '9:16',
  },
  pet_head_tilt: {
    id: 'pet_head_tilt',
    label: 'Pet Head Tilt & Ear Perk',
    camera: 'locked eye-level medium close-up',
    subjectMotion: 'curious head tilt 12 deg, ears perk upward, slow tail wag',
    audioCue: 'soft collar jingle and gentle playful bark',
    defaultDurationSec: 10,
    recommendedAspect: '9:16',
  },
  coastal_drift: {
    id: 'coastal_drift',
    label: 'Scenic Clouds & Water Drift',
    camera: 'slow horizontal parallax pan left-to-right',
    subjectMotion: 'clouds drift smoothly across horizon, rhythmic ocean ripples',
    audioCue: 'steady shoreline breeze and soft surf wash',
    defaultDurationSec: 10,
    recommendedAspect: '16:9',
  },
  archival_restore: {
    id: 'archival_restore',
    label: 'Old Photo Gentle Revival',
    camera: 'steady tripod frame with 2% breathing zoom',
    subjectMotion: 'subtle blink, calm shoulder breath, slight nostalgic nod',
    audioCue: 'quiet ambient warmth with subtle vinyl air',
    defaultDurationSec: 10,
    recommendedAspect: '9:16',
  },
};

export const ASPECT_RATIOS = {
  '9:16': { width: 1080, height: 1920, platform: 'TikTok / Reels / Shorts' },
  '16:9': { width: 1920, height: 1080, platform: 'YouTube / Widescreen' },
  '1:1': { width: 1080, height: 1080, platform: 'Square Feed' },
};

export function buildMotionCue({
  presetId = 'portrait_smile',
  subject = 'portrait photo',
  aspect = '9:16',
  durationSec = 10,
  includeAudio = true,
  customNote = '',
} = {}) {
  const preset = MOTION_PRESETS[presetId];
  if (!preset) {
    throw new Error(`Unknown preset "${presetId}". Available: ${Object.keys(MOTION_PRESETS).join(', ')}`);
  }
  const dims = ASPECT_RATIOS[aspect];
  if (!dims) {
    throw new Error(`Unsupported aspect ratio "${aspect}". Available: ${Object.keys(ASPECT_RATIOS).join(', ')}`);
  }
  const clampedDuration = Math.max(3, Math.min(15, Number(durationSec) || preset.defaultDurationSec));
  const cleanSubject = String(subject || 'photo').trim();
  const promptParts = [
    `Animate ${cleanSubject}:`,
    `${preset.subjectMotion}.`,
    `Camera: ${preset.camera}.`,
    includeAudio ? `Sound: ${preset.audioCue}.` : 'Silent clip without added audio.',
    customNote ? `Direction: ${String(customNote).trim()}.` : '',
  ].filter(Boolean);

  return {
    preset: preset.id,
    label: preset.label,
    aspect,
    dimensions: { width: dims.width, height: dims.height },
    platform: dims.platform,
    durationSec: clampedDuration,
    includeAudio: Boolean(includeAudio),
    prompt: promptParts.join(' '),
    workflowUrl: 'https://www.kavel.ai/video/animate-photos',
    mcpEndpoint: 'https://www.kavel.ai/api/mcp',
  };
}

export function buildMcpJsonRpcRequest(cue, { requestId = 1, toolName = 'animate_photo_plan' } = {}) {
  if (!cue || typeof cue.prompt !== 'string') {
    throw new Error('A valid motion cue object with prompt is required');
  }
  return {
    jsonrpc: '2.0',
    id: requestId,
    method: 'tools/call',
    params: {
      name: toolName,
      arguments: {
        prompt: cue.prompt,
        aspect_ratio: cue.aspect,
        duration_seconds: cue.durationSec,
        with_audio: cue.includeAudio,
        source_workflow: cue.workflowUrl,
      },
    },
  };
}

export function computeKenBurnsTransform(progress, presetId = 'portrait_smile') {
  const t = Math.max(0, Math.min(1, Number(progress) || 0));
  const ease = t * t * (3 - 2 * t);
  if (presetId === 'coastal_drift') {
    return { scale: 1.08, translateX: -3 + 6 * ease, translateY: 0, rotateDeg: 0 };
  }
  if (presetId === 'pet_head_tilt') {
    return { scale: 1 + 0.04 * ease, translateX: 0, translateY: -1.5 * ease, rotateDeg: Math.sin(ease * Math.PI) * 2.4 };
  }
  if (presetId === 'archival_restore') {
    return { scale: 1 + 0.025 * ease, translateX: 0, translateY: -0.8 * ease, rotateDeg: 0 };
  }
  return { scale: 1 + 0.05 * ease, translateX: 1.2 * ease, translateY: -1.2 * ease, rotateDeg: 0.4 * Math.sin(ease * Math.PI) };
}
