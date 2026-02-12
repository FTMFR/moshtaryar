# syntax=docker/dockerfile:1
# ---- Build ----
FROM node:20-alpine AS build

WORKDIR /app

RUN npm config set fetch-timeout 120000 && \
    npm config set fetch-retries 5 && \
    npm config set fetch-retry-mintimeout 20000

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci --prefer-offline --no-audit

COPY . .

# Install all deps (including devDependencies for build), then build with NODE_ENV=production
# (fixes "Html outside _document" and useContext null errors during static export)
RUN npm ci --no-audit --no-fund && NODE_ENV=production npm run build

# ---- Serve ----
FROM nginx:alpine

COPY --from=build /app/out /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
