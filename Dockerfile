FROM node:26-slim AS build
WORKDIR /app
COPY . .
RUN npm ci && npm run build && npm prune --omit=dev

FROM node:26-slim
WORKDIR /app
COPY --from=build /app/package.json /app/server.js ./
COPY --from=build /app/node_modules node_modules
COPY --from=build /app/backend backend
COPY --from=build /app/dist dist
USER node
ENV PORT=8080
EXPOSE 8080
CMD ["node", "server.js", "dist"]
