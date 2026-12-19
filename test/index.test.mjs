import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMotionCue, buildMcpJsonRpcRequest, computeKenBurnsTransform, MOTION_PRESETS } from '../src/index.mjs';

test('buildMotionCue produces valid prompt and dimensions for all presets', () => {
  for (const id of Object.keys(MOTION_PRESETS)) {
    const cue = buildMotionCue({ presetId: id, subject: 'family beach portrait', aspect: '9:16', durationSec: 10 });
    assert.equal(cue.preset, id);
    assert.equal(cue.dimensions.width, 1080);
    assert.equal(cue.dimensions.height, 1920);
    assert.match(cue.prompt, /family beach portrait/);
    assert.equal(cue.workflowUrl, 'https://www.kavel.ai/video/animate-photos');
  }
});

test('buildMcpJsonRpcRequest outputs valid JSON-RPC 2.0 payload', () => {
  const cue = buildMotionCue({ presetId: 'pet_head_tilt', subject: 'golden retriever', aspect: '16:9', durationSec: 8 });
  const rpc = buildMcpJsonRpcRequest(cue, { requestId: 42 });
  assert.equal(rpc.jsonrpc, '2.0');
  assert.equal(rpc.id, 42);
  assert.equal(rpc.method, 'tools/call');
  assert.equal(rpc.params.arguments.aspect_ratio, '16:9');
  assert.equal(rpc.params.arguments.duration_seconds, 8);
});

test('computeKenBurnsTransform clamps out-of-range progress cleanly', () => {
  const start = computeKenBurnsTransform(-0.5, 'coastal_drift');
  const end = computeKenBurnsTransform(1.5, 'coastal_drift');
  assert.equal(start.translateX, -3);
  assert.equal(end.translateX, 3);
});

test('buildMotionCue rejects invalid preset and aspect ratio', () => {
  assert.throws(() => buildMotionCue({ presetId: 'invalid' }), /Unknown preset/);
  assert.throws(() => buildMotionCue({ aspect: '4:3' }), /Unsupported aspect ratio/);
});
