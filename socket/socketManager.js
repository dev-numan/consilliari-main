import { addUserSocket, removeUserSocket } from "./connectedUsers.js";
import { chatHandlers } from "./chatHandlers.js";
import { socketAuthMiddleware } from "../src/middleware/socket.auth.middleware.js";

export const setupSocketListeners = (io) => {
  io.use(socketAuthMiddleware);

  io.on("connection", (socket) => {
    const userId = socket.user.id;
    addUserSocket(userId, socket.id);
    console.log(`UserId ${userId} connected with socket ID: ${socket.id}`);

    chatHandlers(io, socket);

    socket.on("disconnect", () => {
      removeUserSocket(userId, socket.id);
      console.log(`UserId ${userId} disconnected for socket ID: ${socket.id}`);
    });
  });
};
