# Realtime Chat (NestJS + Socket.IO + Prisma + React + Nginx + Docker)

**Test Task:** Build a real-time chat app using NestJS, React, Socket.IO and Prisma ORM.  
Back-end runs in cluster mode (via pm2 / Docker multi-instances).  
The app is fully dockerized.

---

## 🚀 Tech Stack

- ⚡ **NestJS** (WebSocket Gateway)  
- 💬 **Socket.IO** (Realtime messaging)  
- 🗄 **Prisma + PostgreSQL** (Database ORM + storage)  
- ⚛️ **React** (Frontend UI)  
- 🌐 **Nginx** (Static hosting + reverse proxy + websocket upgrade)  
- 🐳 **Docker & Docker Compose** (Deployment)  
- 🔥 **pm2** (Cluster mode outside Docker)

---

## ✅ Deliverables Checklist

- [x] Real-time chat across multiple users/tabs  
- [x] Messages persisted in PostgreSQL via Prisma ORM  
- [x] Backend runs in **cluster mode** (pm2 / multi-instances)  
- [x] Fully dockerized setup with `docker-compose`  
- [x] Screenshots + setup instructions in README.md  

---

## 🚀 Quick Demo – Try It Yourself

1. Run the project (see **Quick start** below).
2. Open [http://localhost:8080](http://localhost:8080) in your browser.
3. Enter **any username** in the input at the top.
4. Open the app in **two browser tabs** (or two devices).
5. Send a message in one tab → it instantly appears in the other.
6. Messages are saved in Postgres and will **persist** even if you restart Docker/PC (unless you remove the `pgdata` volume).

---

## 📸 Screenshots

### Dark Theme Chat UI

![Chat UI](docs/chat-ui-1.png)

### Two Tabs Realtime Sync

![Two Tabs](docs/chat-ui-2.png)

---

## 📂 File Structure

```
realtime-chat/
├─ backend/
│  ├─ src/
│  │  ├─ main.ts
│  │  ├─ app.module.ts
│  │  ├─ chat/
│  │  │  ├─ chat.gateway.ts
│  │  │  ├─ chat.service.ts
│  │  ├─ prisma/
│  │  │  ├─ prisma.service.ts
│  ├─ prisma/
│  │  ├─ schema.prisma
│  ├─ package.json
│  ├─ package-lock.json
│  ├─ tsconfig.json
│  ├─ Dockerfile
│  ├─ .dockerignore
│  ├─ ecosystem.config.js   (pm2)
│  └─ .env
├─ frontend/
│  ├─ src/
│  │  ├─ App.jsx
│  │  ├─ index.jsx
│  │  ├─ global.css         # dark theme reset
│  ├─ package.json
│  ├─ package-lock.json
│  ├─ nginx.conf
│  ├─ Dockerfile
│  ├─ index.html
├─ docker-compose.yml
├─ README.md
├─ vite.config.js
```

**`frontend/src/global.css`:**

```css
/* Reset default white margins/background */
html,
body,
#root {
  height: 100%;
  margin: 0;
  padding: 0;
  background-color: #0f1111; /* dark background */
  font-family: sans-serif;
}
```

---

## ⚙️ Requirements

- Docker & Docker Compose (recommended)
- Node 18+ (for running locally instead of Docker)
- pm2 (`npm i -g pm2`) if running outside Docker

---

## ▶️ Quick Start (Docker)

```bash
# build and start
docker compose build --no-cache
docker compose up -d

# open in browser
http://localhost:8080
```

Stop (but keep DB data):

```bash
docker compose down
```

Reset (remove DB data too):

```bash
docker compose down -v
```

Check running containers:

```bash
docker ps
```

---

## 🗄 Database & Prisma

- Postgres is persisted in a Docker volume `pgdata`.
- Run migrations inside container:

```bash
docker exec -it backend1 npx prisma migrate deploy
```

---

## 🖥 Backend Cluster (pm2 alternative)

For local Docker runs we simulate clustering with **backend1** and **backend2**.  
To run outside Docker with pm2:

```bash
npm run build
pm2 start ecosystem.config.js
```

Check pm2 cluster:

```bash
pm2 list
```

---

