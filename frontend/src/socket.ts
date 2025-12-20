import { io, Socket } from "socket.io-client";

const SOCKET_URL = "https://task-manager-backend-jiwx.onrender.com";


//  Single socket instance
let socket: Socket | null = null;

/**
 * Connect socket AFTER login
 */
export const connectSocket = (userId: string): Socket => {
  if (socket) return socket;

  socket = io(SOCKET_URL, {
    withCredentials: true,
    auth: {
      userId,
    },
  });

  socket.on("connect", () => {
    console.log(" Socket connected:", socket?.id);
  });

  socket.on("disconnect", () => {
    console.log(" Socket disconnected");
  });

  return socket;
};

/**
 * Get current socket instance
 */
export const getSocket = (): Socket | null => {
  return socket;
};

/**
 * Disconnect socket on logout
 */
export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
