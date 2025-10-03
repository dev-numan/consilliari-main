import { tool } from "@langchain/core/tools";
import { getCareerGoals } from "../services/careerGoals.service.js";

export const getCareerGoalsTool = tool(
  async ({ userId }) => {
    try {
      const careerGoals = await getCareerGoals(userId);
      return JSON.stringify(careerGoals);
    } catch (error) {
      return `Error fetching career goals: ${error.message}`;
    }
  },
  {
    name: "getCareerGoalsTool",
    description: "Return the career goals of the user along with the milestones to fulfill those goals",
    schema: {
      type: "object",
      properties: {
        userId: { type: "string", description: "Unique user id of the user" },
      },
      required: ["userId"],
    },
  }
);
