import http from "http";
import express  from "express";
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

/* ======================
   CORS MIDDLEWARE
====================== */

const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    // allow server-to-server / curl
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(null, false);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());

//  THIS IS THE KEY FIX
app.options("*", cors(corsOptions));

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
  console.log(" Socket connected:", socket.id);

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
