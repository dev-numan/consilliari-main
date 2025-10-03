import { tool } from "@langchain/core/tools";
import { getCareerRoadmap } from "../services/careerRoadmap.service.js";

export const getCareerRoadmapTool = tool(
  async ({ userId }) => {
    try {
      const careerRoadmap = await getCareerRoadmap(userId);
      return careerRoadmap;
    } catch (error) {
      return `Error fetching career roadmap: ${error.message}`;
    }
  },
  {
    name: "getCareerRoadmapTool",
    description:
      "Return the career roadmap of the user describing the current previous and future designation of the users along with the steps required to reach future upper designation/position",
    schema: {
      type: "object",
      properties: {
        userId: { type: "string", description: "Unique user id of the user" },
      },
      required: ["userId"],
    },
  }
);
