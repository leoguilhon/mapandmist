# The whole platform. docker-compose.yml builds one image per target:
# migrate, server and web.
FROM node:24-slim AS build
# Prisma's schema engine needs OpenSSL.
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
RUN npm install --global pnpm@12.18.0
ENV CI=true
WORKDIR /app
# The manifests come first, so a change in the code does not install everything again.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/server/package.json apps/server/
COPY apps/web/package.json apps/web/
COPY packages/adventures/package.json packages/adventures/
COPY packages/artwork/package.json packages/artwork/
COPY packages/dice/package.json packages/dice/
COPY packages/dnd5e/package.json packages/dnd5e/
COPY packages/shared/package.json packages/shared/
RUN pnpm install --frozen-lockfile
COPY . .

FROM build AS server-build
RUN pnpm --filter @app/server build
RUN pnpm --filter @app/server deploy --legacy --prod /out

FROM build AS web-build
RUN pnpm --filter @app/web build

# Runs once, before the server, to bring the database up to date.
FROM build AS migrate
WORKDIR /app/apps/server
# Fetches the schema engine now, so that starting needs no internet.
RUN node_modules/.bin/prisma version
CMD ["node_modules/.bin/prisma", "migrate", "deploy"]

FROM node:24-slim AS server
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3100 \
  UPLOADS_DIR=/data/uploads READY_MAPS_DIR=/app/maps ARTWORK_DIR=/app/artwork
WORKDIR /app
COPY --from=server-build /out/node_modules node_modules
COPY --from=server-build /out/package.json ./
COPY --from=server-build /app/apps/server/dist dist
COPY packages/adventures/maps maps
COPY packages/artwork/creatures artwork/creatures
COPY packages/artwork/heroes artwork/heroes
COPY packages/artwork/items artwork/items
COPY packages/artwork/open artwork/open
COPY packages/artwork/story artwork/story
RUN mkdir -p /data/uploads && chown node:node /data/uploads
USER node
EXPOSE 3100
CMD ["node", "--enable-source-maps", "dist/main.js"]

FROM nginx:stable-alpine AS web
COPY config/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=web-build /app/apps/web/dist /usr/share/nginx/html
