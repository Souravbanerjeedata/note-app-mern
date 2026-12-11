import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDb } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

// Vercel sets X-Forwarded-For to the public client IP before invoking the app.
app.set("trust proxy", true);

if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
    }),
  );
}

app.use(express.json());

// Serverless instances reuse this connection promise across warm requests.
app.use(async (req, res, next) => {
  try {
    await connectDb();
    next();
  } catch (error) {
    next(error);
  }
});

app.use(rateLimiter);

app.use("/api/notes", notesRoutes);

const frontendDist = path.join(__dirname, "../frontend/dist");
app.use(express.static(frontendDist));

app.get("/{*splat}", (req, res, next) => {
  if (req.path.startsWith("/api/")) return next();
  res.sendFile(path.join(frontendDist, "index.html"));
});

export default app;

if (!process.env.VERCEL) {
  connectDb()
    .then(() => {
      app.listen(PORT, () => {
        console.log("Server started on PORT:", PORT);
      });
    })
    .catch((error) => {
      console.error("Error connecting to mongodb.", error);
      process.exitCode = 1;
    });
}
