// backend/src/server.ts
import http from "http";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { Server } from "socket.io";

import app from "./app";
import { prisma } from "./config/prisma";

dotenv.config();

const PORT = process.env.PORT || 10000;

//  ALLOWED ORIGINS (LOCAL + PROD)
const allowedOrigins = [
  "http://localhost:5173",
  "https://collaborative-task-manager-git-main-aaryans-projects-b5acd291.vercel.app",
];

// ---------------- HTTP SERVER ----------------
const server = http.createServer(app);

// ---------------- SOCKET.IO ----------------
export const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true,
  },
});

io.on("connection", (socket) => {
  const userId = socket.handshake.auth.userId;

  console.log(" User connected:", socket.id, "User:", userId);

  if (userId) {
    socket.join(userId); // user-specific room
  }

  socket.on("disconnect", () => {
    console.log(" User disconnected:", socket.id);
  });
});

// ---------------- MIDDLEWARES ----------------
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());

// ---------------- START SERVER ----------------
server.listen(PORT, async () => {
  await prisma.$connect();
  console.log("Database connected");
  console.log(` Server running on port ${PORT}`);
});
