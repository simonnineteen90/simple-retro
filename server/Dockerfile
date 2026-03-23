FROM node:22-alpine AS base
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install

FROM base AS dev
COPY . .
CMD ["node", "--watch", "src/server.js"]

FROM base AS test
COPY . .
CMD ["npm", "test"]

FROM base AS prod
COPY . .
CMD ["node", "src/server.js"]
