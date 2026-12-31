# VPuppet docs image, built by Coolify on daemongate (or anywhere: `docker build .`).
# Needs the full git history for page dates: in Coolify, Advanced → turn off shallow clone.
# The BloodyDocs version and checksum come from .github/workflows/pages.yml, so a bump there
# is all an upgrade needs.
FROM node:24-bookworm-slim AS build
RUN apt-get update \
 && apt-get install -y --no-install-recommends git zip curl ca-certificates \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /src
COPY . .
RUN set -eu; \
    BLOODY=$(sed -nE 's/^[[:space:]]*BLOODY:[[:space:]]*["'\'']?([0-9A-Za-z.-]+).*/\1/p' .github/workflows/pages.yml | head -1); \
    SHA=$(sed -nE 's/^[[:space:]]*BLOODY_SHA256:[[:space:]]*["'\'']?([0-9a-f]{64}).*/\1/p' .github/workflows/pages.yml | head -1); \
    test -n "$BLOODY" && test -n "$SHA"; \
    curl -fsSLo /tmp/bloody.tgz "https://github.com/madster456/bloody/releases/download/v$BLOODY/bloody-$BLOODY-linux-x64.tar.gz"; \
    echo "$SHA  /tmp/bloody.tgz" | sha256sum -c; \
    tar -xzf /tmp/bloody.tgz -C /opt; \
    export PATH="/opt/bloody-$BLOODY-linux-x64:$PATH"; \
    git config --global --add safe.directory /src; \
    if [ "$(git rev-parse --is-shallow-repository)" != false ]; then echo "full git history needed (turn off shallow clone)"; exit 1; fi; \
    node scripts/pack-downloads.mjs; \
    node scripts/ask-copies.mjs --check; \
    find content -name '*.mdx' -delete; \
    bloody check --strict; \
    bloody build; \
    node scripts/old-addresses.mjs; \
    rm -f out/.bloody-*; \
    printf '{"commit": "%s", "builtAt": "%s"}\n' "$(git rev-parse HEAD)" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" > out/build.json; \
    test -f out/index.html && test -f out/404.html

FROM nginx:1.30-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/out /site
