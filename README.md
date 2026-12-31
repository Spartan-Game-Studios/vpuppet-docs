# VPuppet docs

The user documentation for [VPuppet](https://vpuppet.spartangamestudios.com), a webcam VTuber app for macOS, Windows and Linux. English, Russian, Simplified Chinese and Spanish.

Built with [BloodyDocs](https://bloodydocs.com) 0.3.3 (the program `bloody`; there is nothing to install besides it and Node). Every page is static HTML. The site is served from our own server, where Coolify builds the `Dockerfile` (web server settings in `deploy/nginx.conf`); `/build.json` says which commit is live.

Get `bloody` for your computer from its [releases](https://github.com/madster456/bloody/releases/tag/v0.3.3), then:

```sh
bloody dev                       # shows the site while you write
bloody check --strict            # broken links and mistakes; also runs on every pull request

node scripts/pack-downloads.mjs  # a full build, into out/
bloody build
node scripts/old-addresses.mjs
```

- `bloody.json` has the settings, the languages and the Russian words of the interface; `style.css` the look; `head.html` sends visitors of `/` to their language.
- `public/site.js` is ASK (the docs chatbot) and the messages to the VPuppet app, which shows this site as its USER GUIDE.
- Pages are in `content/docs/`, one file per language: `page.md` (English), `page.ru.md`, `page.zh-CN.md`, `page.es.md`. Every page needs all four. The sidebar's order is in `meta.json` (and `meta.<lang>.json`).
- Blog posts are in `content/blog/`, four files per post like the docs, with a `date` (YYYY-MM-DD). Each starts with a `vp-date` line; add the post to the `index` pages and `meta` files there too.
- The home page is `content/index.md` and its translations.
- English pages used to be at `/en/...`; `scripts/old-addresses.mjs` keeps those addresses working. VPuppet opens `/en/docs/`, so keep it.
- The footer is `footerHtml` in `bloody.json`, per language.
- After editing a page in `content/docs`, run `node scripts/ask-copies.mjs`. It rewrites the `.mdx` copies that the ASK server reads; the build stops if they are out of date. `bloody` notes that it does not read them, which is right.
- Screenshots go in `public/screenshots/<lang>/`.
- `public/mcp/` holds the MCP install scripts that the MCP page tells users to run.
- Each folder in `downloads/` is zipped into `/downloads/<name>.zip` by `scripts/pack-downloads.mjs`.

Only CC0 avatars appear in screenshots.

Copyright © Spartan Game Studios. All rights reserved.
