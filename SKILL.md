---
name: animate-photos-mcp-studio
description: Build structured camera-motion cues, aspect ratios, audio directions, and Streamable HTTP MCP payloads for photo animation workflows.
---

# Animate Photos Motion-Cue & MCP Skill

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card. This Agent Skill helps Claude Code, Codex, and Cursor agents plan motion cues for [animate photos](https://www.kavel.ai/video/animate-photos) workflows from a single still image.

## When to Use

- Turning a portrait selfie, pet snapshot, or scenic travel photo into a 10-second vertical or widescreen motion brief.
- Drafting explicit camera movement, natural facial motion, and synchronized sound cues before generating a clip.
- Preparing JSON-RPC payloads for the remote Streamable HTTP MCP endpoint at `https://www.kavel.ai/api/mcp`.

## Quick CLI Usage

```bash
node bin/animate-photos-cli.mjs --list
node bin/animate-photos-cli.mjs --preset portrait_smile --subject "golden hour selfie" --aspect 9:16 --duration 10
node bin/animate-photos-cli.mjs --preset pet_head_tilt --subject "corgi on grass" --mcp
```

## Workflow Endpoints

- Photo animation tool: [animate photos](https://www.kavel.ai/video/animate-photos)
- Video hub: https://www.kavel.ai/video
- Video templates: https://www.kavel.ai/ai-video-templates
- Remote MCP endpoint: https://www.kavel.ai/api/mcp
- Interactive browser previewer: https://codebyjj.github.io/animate-photos-mcp-studio/
