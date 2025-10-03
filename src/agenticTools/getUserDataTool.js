import { tool } from "@langchain/core/tools";
import { findUserById } from "../services/auth.service.js";

export const getUserDataTool = tool(
  async ({ userId }) => {
    try {
      const user = await findUserById(userId);

      const userData = {
        full_name: user?.full_name,
        email: user?.email,
      };
      return JSON.stringify(userData);
    } catch (error) {
      return `Error getting user data: ${error.message}`;
    }
  },
  {
    name: "getUserDataTool",
    description: "Returns user personal information such as their name and email",
    schema: {
      type: "object",
      properties: {
        userId: { type: "string", description: "Unique user id of the user" },
      },
      required: ["userId"],
    },
  }
);
