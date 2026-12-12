# Notepad — MERN Stack Notes App

A clean and modern note-taking web application built with the **MERN** stack (MongoDB, Express, React, Node.js).

Create, view, edit, and delete notes with a beautiful dark UI. Includes rate limiting, toast notifications, and a responsive card-based layout.

**Live Demo:** [https://notepad-app-mern-stack.vercel.app/](https://notepad-app-mern-stack.vercel.app/)

---

## Preview

| Home | Create / Edit | Note Detail |
|------|---------------|-------------|
| ![Preview 1](preview-1.png) | ![Preview 2](preview-2.png) | ![Preview 3](preview-3.png) |

---

## Features

- **CRUD Notes** — Create, read, update, and delete notes
- **Beautiful Dark UI** — Modern card-based design with Tailwind CSS + DaisyUI
- **Rate Limiting** — Powered by Upstash Redis to prevent abuse
- **Toast Notifications** — User feedback with `react-hot-toast`
- **Responsive Layout** — Works well on desktop and mobile
- **Timestamps** — Notes display creation date
- **Serverless Ready** — Optimized for Vercel deployment

---

## Tech Stack

### Frontend
- React 19 + Vite
- Tailwind CSS 4 + DaisyUI
- React Router
- Axios
- Lucide React (icons)
- React Hot Toast

### Backend
- Node.js + Express 5
- MongoDB + Mongoose
- Upstash Redis (rate limiting)
- CORS + dotenv

---

## Project Structure

```
note-app-mern/
├── backend/
│   └── src/
│       ├── config/          # DB + Upstash config
│       ├── controllers/     # Note controllers
│       ├── middleware/      # Rate limiter
│       ├── models/          # Note schema
│       ├── routes/          # API routes
│       └── server.js
├── frontend/
│   └── src/
│       ├── components/      # Navbar, NoteCard, etc.
│       ├── pages/           # Home, Create, Detail
│       ├── lib/             # Axios instance
│       └── ...
├── preview-1.png
├── preview-2.png
├── preview-3.png
├── package.json
└── vercel.json
```

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB Atlas account (or local MongoDB)
- Upstash Redis account (for rate limiting)

### 1. Clone the repository

```bash
git clone https://github.com/Souravbanerjeedata/note-app-mern.git
cd note-app-mern
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
MONGO_URI=your_mongodb_connection_string
UPSTASH_REDIS_REST_URL=your_upstash_redis_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_token
PORT=5001
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

### 4. Run Locally

**Terminal 1 – Backend**
```bash
cd backend
npm run dev
```

**Terminal 2 – Frontend**
```bash
cd frontend
npm run dev
```

Frontend will be available at `http://localhost:5173`  
Backend API at `http://localhost:5001`

---

## API Endpoints

| Method | Endpoint          | Description          |
|--------|-------------------|----------------------|
| GET    | `/api/notes`      | Get all notes        |
| GET    | `/api/notes/:id`  | Get a single note    |
| POST   | `/api/notes`      | Create a new note    |
| PUT    | `/api/notes/:id`  | Update a note        |
| DELETE | `/api/notes/:id`  | Delete a note        |

---

## Deployment

This project is configured for **Vercel** with a multi-service setup (see `vercel.json`).

1. Push the repository to GitHub
2. Import the project in Vercel
3. Add the environment variables (`MONGO_URI`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`)
4. Deploy

---

## Environment Variables

| Variable                    | Description                          |
|-----------------------------|--------------------------------------|
| `MONGO_URI`                 | MongoDB connection string            |
| `UPSTASH_REDIS_REST_URL`    | Upstash Redis REST URL               |
| `UPSTASH_REDIS_REST_TOKEN`  | Upstash Redis REST Token             |
| `PORT`                      | Backend port (default: 5001)         |

---

## License

This project is open source and available under the [ISC License](LICENSE).

---

Made with ❤️ using the MERN stack
