# VPuppet docs

The user documentation for [VPuppet](https://vpuppet.spartangamestudios.com), a webcam VTuber app for macOS, Windows and Linux. English, Russian, Simplified Chinese and Spanish.

Built with [Fumadocs](https://fumadocs.dev) on Next.js as a static export, and published to GitHub Pages on every push to `main`.

```sh
pnpm install
pnpm dev      # http://localhost:3100
pnpm build    # static site in out/
```

- Pages are in `content/docs/`, one file per language: `page.mdx` (English), `page.ru.mdx`, `page.zh-CN.mdx`, `page.es.mdx`. Every page needs all four.
- Screenshots go in `public/screenshots/<lang>/`.
- `public/mcp/` holds the MCP install scripts that the MCP page tells users to run.
- Each folder in `downloads/` is zipped into `/downloads/<name>.zip` at build time.

Only CC0 avatars appear in screenshots.

Copyright © Spartan Game Studios. All rights reserved.
