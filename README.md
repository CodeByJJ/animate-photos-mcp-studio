# Animate Photos MCP Studio

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card. This zero-dependency MIT toolkit provides a Node.js motion-cue builder, an interactive HTML5 browser studio, a `SKILL.md` Agent Skill, and a Streamable HTTP MCP starter tailored for [animate photos](https://www.kavel.ai/video/animate-photos) workflows.

## Live Interactive Browser Studio

Open the browser previewer (runs 100% client-side with zero uploads required):

- **Interactive Studio**: https://codebyjj.github.io/animate-photos-mcp-studio/
- **Online Photo Animation Workflow**: [animate photos](https://www.kavel.ai/video/animate-photos)

## What Is Included

1. **Zero-Dependency Motion-Cue Library (`src/index.mjs`)** — Presets for portrait smiles/blinks, pet head tilts, coastal cloud/water parallax, and gentle old-photo revival with aspect-ratio presets (`9:16`, `16:9`, `1:1`) and audio direction.
2. **CLI Generator (`bin/animate-photos-cli.mjs`)** — Outputs structured prompt briefs or JSON-RPC 2.0 payloads for Streamable HTTP MCP clients.
3. **Interactive Canvas Previewer (`docs/index.html`)** — Drop any local photo (or test with a built-in canvas portrait), preview live camera motion transforms, and export a ready-to-run cue sheet.
4. **Agent Skill (`SKILL.md`) & MCP Manifest (`server.json`)** — Drop directly into Claude Code, Codex, or Cursor MCP configurations.

## Quick Start

```bash
git clone https://github.com/CodeByJJ/animate-photos-mcp-studio.git
cd animate-photos-mcp-studio
npm test

# List built-in camera + subject presets
node bin/animate-photos-cli.mjs --list

# Generate a 10-second vertical portrait motion brief
node bin/animate-photos-cli.mjs --preset portrait_smile --subject "beach selfie at sunset" --aspect 9:16 --duration 10

# Output a Streamable HTTP MCP JSON-RPC payload
node bin/animate-photos-cli.mjs --preset pet_head_tilt --subject "terrier on sofa" --mcp
```

## Remote MCP Configuration

Connect any Streamable HTTP MCP client directly to `https://www.kavel.ai/api/mcp`:

```json
{
  "mcpServers": {
    "kavel": {
      "url": "https://www.kavel.ai/api/mcp"
    }
  }
}
```

## Related Resources

- Main workflow: [animate photos](https://www.kavel.ai/video/animate-photos)
- Video studio hub: https://www.kavel.ai/video
- Image studio hub: https://www.kavel.ai/image
- Video templates: https://www.kavel.ai/ai-video-templates
- Machine-readable docs: https://www.kavel.ai/llms.txt
- API documentation: https://kavel.readthedocs.io/en/latest/
