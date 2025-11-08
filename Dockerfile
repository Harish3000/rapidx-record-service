# ---- Base Stage ----
FROM node:20-alpine AS base
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install

# ---- Development Stage ----
FROM base AS development
WORKDIR /usr/src/app
COPY --from=base /usr/src/app/node_modules ./node_modules
COPY . .
CMD ["npm", "run", "start:dev"]

# ---- Production Stage ----
FROM base AS production
WORKDIR /usr/src/app
COPY --from=base /usr/src/app/node_modules ./node_modules
COPY . .
RUN npm run build
ENV NODE_ENV=production
CMD ["node", "dist/main"]