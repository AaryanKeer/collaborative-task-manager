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

/* ======================
   ALLOWED ORIGINS
====================== */

const allowedOrigins = [
  "http://localhost:5173",
  "https://collaborative-task-manager-ebon.vercel.app",
];

// ✅ ALLOW ALL VERCEL PREVIEW DOMAINS
const isAllowedOrigin = (origin: string | undefined) => {
  if (!origin) return true;

  if (allowedOrigins.includes(origin)) return true;

  // ✅ allow *.vercel.app
  if (origin.endsWith(".vercel.app")) return true;

  return false;
};

/* ======================
   GLOBAL CORS (ONLY PLACE)
====================== */

app.use(
  cors({
    origin: (origin, callback) => {
      if (isAllowedOrigin(origin)) {
        callback(null, true);
      } else {
        callback(null, false); // ❗ DO NOT THROW ERROR
      }
    },
    credentials: true,
  })
);

//  DO NOT ADD app.options("*")
//  DO NOT ADD app.options(/.*/)

app.use(cookieParser());
app.use(express.json());

/* ======================
   SOCKET.IO
====================== */

const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true,
  },
});

io.on("connection", (socket) => {
  const userId = socket.handshake.auth?.userId;
  console.log("🔌 Socket connected:", socket.id);

  if (userId) {
    socket.join(userId);
  }

  socket.on("disconnect", () => {
    console.log(" Socket disconnected:", socket.id);
  });
});

/* ======================
   START SERVER
====================== */

server.listen(PORT, async () => {
  await prisma.$connect();
  console.log("Database connected");
  console.log(` Server running on port ${PORT}`);
});
