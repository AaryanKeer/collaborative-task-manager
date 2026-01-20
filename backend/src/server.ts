import express from "express";
import http from "http";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { Server } from "socket.io";
import { prisma } from "./config/prisma";

import authRoutes from "./routes/auth.routes";
import taskRoutes from "./routes/task.routes";
import userRoutes from "./routes/user.routes";

dotenv.config();

console.log("🔥 SERVER.TS LOADED 🔥");

const app = express();
const PORT = 5000;

/* ======================
   CORS (LOCAL ONLY)
====================== */
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/* ======================
   MIDDLEWARES
====================== */
app.use(express.json());
app.use(cookieParser());

/* ======================
   ROUTES
====================== */
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "OK" });
});

/* ======================
   SOCKET.IO
====================== */
const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

/* ======================
   START SERVER
====================== */
server.listen(PORT, async () => {
  await prisma.$connect();
  console.log("Database connected");
  console.log(`🚀 Server running on port ${PORT}`);
});
