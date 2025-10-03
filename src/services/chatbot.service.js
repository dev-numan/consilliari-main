import prisma from "../lib/prisma.js";

export const saveMessage = async (userId, messageObj) => {
  if (!messageObj || !userId) return;

  const message = await prisma.message.create({
    data: {
      user_id: userId,
      role: messageObj.role,
      content: messageObj.content,
    },
  });

  // Increment the user's message count
  await prisma.user.update({
    where: { id: userId },
    data: {
      pinecone_message_count: {
        increment: 1,
      },
    },
  });

  return message;
};

export const getUserMessageCount = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { pinecone_message_count: true },
  });
  return user?.pinecone_message_count || 0;
};

export const updateUserMessageCount = async (userId, pinecone_message_count) => {
  await prisma.user.update({
    where: { id: userId },
    data: { pinecone_message_count },
  });
};

export const getMessageCount = async (userId) => {
  const count = await prisma.message.count({
    where: {
      user_id: userId,
    },
  });
  return count;
};

export const getMessages = async (userId, page = 1, limit = 20) => {
  const skip = (page - 1) * limit;

  const messages = await prisma.message.findMany({
    where: {
      user_id: userId,
    },
    orderBy: {
      created_at: "desc",
    },
    skip: skip,
    take: limit,
  });

  // Reverse the order to get oldest first (for frontend display)
  return messages.reverse();
};

export const hasUserSentMessages = async (userId) => {
  const userMessage = await prisma.message.findFirst({
    where: {
      user_id: userId,
      role: "user",
    },
  });

  return !!userMessage;
};
