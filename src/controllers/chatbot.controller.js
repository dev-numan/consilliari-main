import { chatbotPromptHandler, chatbotPromptHandlerStream } from "../lib/langchainSetup.js";
import { catchAsync } from "../utils/error.js";
import { createError } from "../utils/createError.js";
import { storeChatMessageVector } from "../lib/storeChatMessageVector.js";
import { fetchRelevantChatVector } from "../lib/fetchRelevantChatVector.js";
import { chatbotPrompt } from "../llmPrompts/chatbotPrompt.js";
import { chatbotSummaryPrompt } from "../llmPrompts/chatbotSummaryPrompt.js";
import { getLLMResponse, getLLMResponseStream } from "../lib/llmConfig.js";
import { saveMessage, getMessages, getMessageCount, getUserMessageCount, updateUserMessageCount } from "../services/chatbot.service.js";
import { returnBackGreetingPrompt } from "../llmPrompts/returnBackGreetingPrompt.js";
import { decreaseUserRemainingMessages, getUserRemainingMessages } from "../services/payment.service.js";
import { findSubscriptionByUserId } from "../services/payment.service.js";
import { firstChatbotInteractionPrompt } from "../llmPrompts/firstChatbotInteractionPrompt.js";

export const sendMessage = async (userId, messages = [], isReturningAfterLongTime = false) => {
  try {
    // Check Authentication
    const [userSubscription, remaining_messages] = await Promise.all([findSubscriptionByUserId(userId), getUserRemainingMessages(userId)]);
    if (userSubscription?.plan?.type == "Free" && remaining_messages <= 0) {
      console.log("reached limit");
      throw new Error("Free plan limit reached");
    }

    const newUpcomingMessage =
      Array.isArray(messages) && messages.length > 0 ? (messages[messages.length - 1].role === "user" ? messages[messages.length - 1] : null) : null;

    let relevantChunks = [];
    if (newUpcomingMessage) {
      relevantChunks = await fetchRelevantChatVector(userId, newUpcomingMessage?.content);
    }

    let aiResponse;
    if (isReturningAfterLongTime) {
      aiResponse = await getLLMResponse({ systemPrompt: returnBackGreetingPrompt(), messages, model: "gpt-4o-mini" });
    } else {
      const systemMessage = {
        role: "system",
        content: chatbotPrompt(userId, relevantChunks),
      };
      aiResponse = await chatbotPromptHandler([systemMessage, ...messages]);
    }

    let currentMessageCount = await getUserMessageCount(userId);
    if (newUpcomingMessage) {
      currentMessageCount++;
    }
    if (currentMessageCount >= 10) {
      const worthStoring = await getLLMResponse({ systemPrompt: chatbotSummaryPrompt(messages), messages: [], model: "gpt-4o-mini" });
      const parsedWorthStoring = JSON.parse(worthStoring);
      if (parsedWorthStoring?.should_store) {
        storeChatMessageVector(userId, parsedWorthStoring?.summaries);
        // Reset message count after creating summary
        await updateUserMessageCount(userId, 0);
      }
    }
    (async () => {
      if (newUpcomingMessage) {
        await saveMessage(userId, newUpcomingMessage);
        decreaseUserRemainingMessages(userId);
      }
      await saveMessage(userId, { role: "assistant", content: aiResponse });
      if (newUpcomingMessage && userSubscription?.plan?.type == "Free") {
        decreaseUserRemainingMessages(userId);
      }
    })();

    return aiResponse;
  } catch (error) {
    throw new Error("Free plan limit reached");
  }
};

// Streaming version that emits chunks via socket
export const sendMessageStream = async (userId, messages = [], isReturningAfterLongTime = false, socket) => {
  try {
    // Check Authentication
    const [userSubscription, remaining_messages] = await Promise.all([findSubscriptionByUserId(userId), getUserRemainingMessages(userId)]);
    if (userSubscription?.plan?.type == "Free" && remaining_messages <= 0) {
      console.log("reached limit");
      socket.emit("receiveMessageChunk", {
        type: "chunk",
        content: "Your free plan limit has been reached",
      });
      socket.emit("receiveMessageChunk", {
        type: "end",
        content: "",
      });
      return;
    }

    const newUpcomingMessage =
      Array.isArray(messages) && messages.length > 0 ? (messages[messages.length - 1].role === "user" ? messages[messages.length - 1] : null) : null;

    let relevantChunks = [];
    if (newUpcomingMessage) {
      relevantChunks = await fetchRelevantChatVector(userId, newUpcomingMessage?.content);
    }

    // Emit start signal
    socket.emit("receiveMessageChunk", {
      type: "start",
      content: "",
    });

    let aiResponse;

    // Create callback function to emit chunks
    const onChunk = (token) => {
      // Double-check to filter out any empty or whitespace-only tokens
      if (token) {
        socket.emit("receiveMessageChunk", {
          type: "chunk",
          content: token,
        });
      }
    };

    if (isReturningAfterLongTime) {
      aiResponse = await getLLMResponseStream({
        systemPrompt: returnBackGreetingPrompt(),
        messages,
        model: "gpt-4o-mini",
        onChunk,
      });
    } else if (messages?.length <= 0) {
      const systemMessage = {
        role: "system",
        content: firstChatbotInteractionPrompt(userId),
      };
      aiResponse = await chatbotPromptHandlerStream([systemMessage, ...messages], onChunk);
    } else {
      const systemMessage = {
        role: "system",
        content: chatbotPrompt(userId, relevantChunks),
      };
      aiResponse = await chatbotPromptHandlerStream([systemMessage, ...messages], onChunk);
    }

    // Emit end signal
    socket.emit("receiveMessageChunk", {
      type: "end",
      content: "",
    });

    // Handle message counting and storage (same as original)
    let currentMessageCount = await getUserMessageCount(userId);
    if (newUpcomingMessage) {
      currentMessageCount++;
    }
    if (currentMessageCount >= 10) {
      const worthStoring = await getLLMResponse({ systemPrompt: chatbotSummaryPrompt(messages), messages: [], model: "gpt-4o-mini" });
      const parsedWorthStoring = JSON.parse(worthStoring);
      if (parsedWorthStoring?.should_store) {
        storeChatMessageVector(userId, parsedWorthStoring?.summaries);
        // Reset message count after creating summary
        await updateUserMessageCount(userId, 0);
      }
    }

    // Save messages asynchronously (same as original)
    (async () => {
      if (newUpcomingMessage) {
        await saveMessage(userId, newUpcomingMessage);
      }
      await saveMessage(userId, { role: "assistant", content: aiResponse });
      if (userSubscription?.plan?.type == "Free") {
        decreaseUserRemainingMessages(userId);
      }
    })();

    return aiResponse;
  } catch (error) {
    socket.emit("receiveMessageChunk", {
      type: "chunk",
      content: "Coach not available at the moment",
    });
    socket.emit("receiveMessageChunk", {
      type: "end",
      content: "",
    });
  }
};

export const getUserMessages = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 70;

  if (page < 1 || limit < 1 || limit > 70) {
    return next(createError(400, "Invalid page or limit parameters"));
  }

  const [messages, totalCount, remaining_messages] = await Promise.all([
    getMessages(userId, page, limit),
    getMessageCount(userId),
    getUserRemainingMessages(userId),
  ]);

  res.status(200).json({
    success: true,
    data: {
      messages,
      remaining_messages,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
        hasNextPage: page * limit < totalCount,
        hasPrevPage: page > 1,
      },
    },
  });
});
