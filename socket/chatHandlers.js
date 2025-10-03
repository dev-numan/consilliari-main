import { sendMessage, sendMessageStream } from "../src/controllers/chatbot.controller.js";

export const chatHandlers = (io, socket) => {
  // Original non-streaming handler (kept for backward compatibility)
  socket.on("sendMessage", async (data) => {
    console.log("send message called");
    try {
      const response = await sendMessage(socket.user.id, data?.messages, data?.isReturningAfterLongTime);

      socket.emit("receiveMessage", {
        role: "assistant",
        content: response,
      });
    } catch (error) {
      socket.emit("receiveMessage", {
        role: "assistant",
        content: "Coach not available at the moment",
      });
    }
  });

  // New streaming handler
  socket.on("sendMessageStream", async (data) => {
    console.log("send message stream called");
    try {
      await sendMessageStream(socket.user.id, data?.messages, data?.isReturningAfterLongTime, socket);
    } catch (error) {
      console.error("Streaming chat error:", error);
      // Error is already emitted by the controller
    }
  });
};
