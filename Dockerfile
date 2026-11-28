# Impact Athletes website — production image (Node 24 has SQLite built in).
FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production
# Database, uploads and first-admin file live on a persistent volume mounted here.
ENV DATA_DIR=/data
COPY --from=build /app/package.json /app/package-lock.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/next.config.ts ./next.config.ts
EXPOSE 3000
# Railway and most hosts provide PORT; next start reads it.
CMD ["sh", "-c", "npx next start -p ${PORT:-3000}"]
