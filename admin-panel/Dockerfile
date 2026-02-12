# syntax=docker/dockerfile:1
# ---- Build ----
FROM node:20-alpine AS build

WORKDIR /app

# Ensure devDependencies (typescript, vite) are installed
ENV NODE_ENV=development

# Increase npm network resilience (helps with flaky connections)
RUN npm config set fetch-timeout 120000 && \
    npm config set fetch-retries 5 && \
    npm config set fetch-retry-mintimeout 20000

COPY package.json package-lock.json ./
# Cache npm install so repeated builds are fast when deps unchanged
RUN --mount=type=cache,target=/root/.npm \
    npm ci --prefer-offline --no-audit

COPY . .

# Run npm ci and build in same layer so node_modules is guaranteed before build
RUN npm ci --no-audit --no-fund && npm run build

# ---- Serve ----
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
