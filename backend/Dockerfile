
FROM node:20-bullseye-slim AS builder
WORKDIR /app

COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

COPY . .
RUN npx prisma generate
RUN npm run build


FROM node:20-bullseye-slim
WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/package*.json ./


EXPOSE 3000
CMD sh -c "npx prisma migrate deploy && node dist/main.js"
