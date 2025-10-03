import { tool } from "@langchain/core/tools";
import { getUserSettings } from "../services/user.settings.service.js";

export const getCVTool = tool(
  async ({ userId }) => {
    try {
      const userSettings = await getUserSettings(userId);

      return userSettings?.resume_content ? userSettings?.resume_content : userSettings?.resume;
    } catch (error) {
      return `Error getting cv data: ${error.message}`;
    }
  },
  {
    name: "getCVTool",
    description:
      "Return the overall content of user's cv or resume such as their personal information, work experience, companies they work for,  projects, skills, certifications, awards, achievements, hobbies",
    schema: {
      type: "object",
      properties: {
        userId: { type: "string", description: "Unique user id of the user" },
      },
      required: ["userId"],
    },
  }
);
