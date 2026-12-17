# syntax=docker/dockerfile:1

# ---- build stage -----------------------------------------------------------
# Vite + React + Tailwind. The lockfile is copied first so the dependency
# layer is cached and only the source invalidates it.
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

# The repo ships base: "/portfolio-react/" because it was published to GitHub
# Pages under a subpath. Serving it from the root of a domain needs base "/",
# otherwise every asset request 404s. Passing --base on the CLI overrides the
# value in vite.config.js without editing the repo.
ARG BASE_PATH=/
RUN npm run build -- --base="${BASE_PATH}" \
    && test -f dist/index.html \
    && echo "built: base=${BASE_PATH}"

# ---- runtime stage ---------------------------------------------------------
# nginx-unprivileged serves the static bundle on an unprivileged port; the
# edge proxy (Caddy) is the only thing that binds 80/443.
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime

LABEL org.opencontainers.image.title="saulpinedo portfolio" \
      org.opencontainers.image.description="Portfolio de Saúl Pinedo — React + Vite + Tailwind" \
      org.opencontainers.image.source="https://github.com/saulpinedo/portfolio-react"

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1

USER nginx
