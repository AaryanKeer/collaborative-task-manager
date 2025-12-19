import http from "http";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { Server } from "socket.io";

import app from "./app";
import { prisma } from "./config/prisma";

dotenv.config();

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = http.createServer(app);

// Create Socket.IO server
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

// Socket connection
io.on("connection", (socket) => {
  const userId = socket.handshake.auth.userId;

  console.log("🔌 User connected:", socket.id, "User:", userId);

  // Join room for user (important for notifications)
  if (userId) {
    socket.join(userId);
  }

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

// Middlewares
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());

// Start server
server.listen(PORT, async () => {
  await prisma.$connect();
  console.log("Database connected");
  console.log(` Server is running on port ${PORT}`);
});
