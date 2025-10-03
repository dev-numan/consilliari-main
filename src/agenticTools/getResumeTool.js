import { tool } from "@langchain/core/tools";
import { getResumeAnalysis } from "../services/resumeAnalysis.service.js";

export const getResumeAnalysisTool = tool(
  async ({ userId }) => {
    try {
      const resumeAnalysis = await getResumeAnalysis(userId);
      return resumeAnalysis;
    } catch (error) {
      return `Error placing order: ${error.message}`;
    }
  },
  {
    name: "getResumeAnalysis",
    description:
      "Return the resume analysis of user's cv or resume such as their resume strengths, weaknesses, keyword analysis and a link of their optimized resume where all weaknesses are resolved.",
    schema: {
      type: "object",
      properties: {
        userId: { type: "string", description: "Unique user id of the user" },
      },
      required: ["userId"],
    },
  }
);
