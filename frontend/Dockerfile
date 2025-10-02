# Stage 1: build React app
FROM node:20-bullseye-slim AS build
WORKDIR /app

COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi
RUN npm install --force rollup   # fix rollup issue

COPY . .
RUN npm run build


FROM nginx:stable-alpine
WORKDIR /usr/share/nginx/html

COPY --from=build /app/dist ./
COPY ./nginx.conf /etc/nginx/nginx.conf

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
