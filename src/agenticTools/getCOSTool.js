import { tool } from "@langchain/core/tools";
import { getCOSAnalysis } from "../services/cosAnalysis.service.js";

export const getCOSTool = tool(
  async ({ userId }) => {
    try {
      const cosAnalysis = await getCOSAnalysis(userId);
      return JSON.stringify(cosAnalysis);
    } catch (error) {
      return `Error fetching COS analysis: ${error.message}`;
    }
  },
  {
    name: "getCOSTool",
    description:
      "Return the Career Optimization Score (COS) analysis of the user including the detailed strengths and areas for improvement for all the 5 COS pillars (Career Capital, Skill & Readiness, Performance & Impact, Growth Engine, Alignment & Market Positioning",
    schema: {
      type: "object",
      properties: {
        userId: { type: "string", description: "Unique user id of the user" },
      },
      required: ["userId"],
    },
  }
);
