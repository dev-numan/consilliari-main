import { tool } from "@langchain/core/tools";
import { getSalaryAnalysis } from "../services/salaryAnalysis.service.js";

export const getSalaryAnalysisTool = tool(
  async ({ userId }) => {
    try {
      const salaryAnalysis = await getSalaryAnalysis(userId);
      return salaryAnalysis;
    } catch (error) {
      return `Error fetching salary analysis: ${error.message}`;
    }
  },
  {
    name: "getSalaryAnalysisTool",
    description:
      "Return the salary analysis of user including user current salary, 25th percentile, 75th percentile, market-median as well as negotiation strategies to increase salary, talking points and possible pushbacks and counter to pushback scripts as well.",
    schema: {
      type: "object",
      properties: {
        userId: { type: "string", description: "Unique user id of the user" },
      },
      required: ["userId"],
    },
  }
);
