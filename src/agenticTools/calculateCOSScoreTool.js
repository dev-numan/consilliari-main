import { tool } from "@langchain/core/tools";

export const calculateCOSScoreTool = tool(
  async ({ careerCapital, skillsAndReadiness, performanceAndImpact, growthEngine, alignmentAndMarket }) => {
    try {
      // Calculate weighted scores
      const careerCapitalWeighted = careerCapital * 0.2;
      const skillsAndReadinessWeighted = skillsAndReadiness * 0.25;
      const performanceAndImpactWeighted = performanceAndImpact * 0.2;
      const growthEngineWeighted = growthEngine * 0.2;
      const alignmentAndMarketWeighted = alignmentAndMarket * 0.15;

      // Calculate total COS score
      const totalCOSScore =
        careerCapitalWeighted + skillsAndReadinessWeighted + performanceAndImpactWeighted + growthEngineWeighted + alignmentAndMarketWeighted;

      return totalCOSScore;
    } catch (error) {
      return `Error calculating COS score: ${error.message}`;
    }
  },
  {
    name: "calculateCOSScore",
    description:
      "Calculate the Total Career Optimization Score (COS) using individual scores of 5 pillars: Career Capital (20%), Skills & Readiness (25%), Performance & Impact (20%), Growth Engine (20%), and Alignment & Market (15%). Use this tool whenever you need to calculate the total COS score from individual pillar scores.",
    schema: {
      type: "object",
      properties: {
        careerCapital: {
          type: "number",
          description: "Career Capital pillar score (0-100)",
        },
        skillsAndReadiness: {
          type: "number",
          description: "Skills & Readiness pillar score (0-100)",
        },
        performanceAndImpact: {
          type: "number",
          description: "Performance & Impact pillar score (0-100)",
        },
        growthEngine: {
          type: "number",
          description: "Growth Engine pillar score (0-100)",
        },
        alignmentAndMarket: {
          type: "number",
          description: "Alignment & Market pillar score (0-100)",
        },
      },
      required: ["careerCapital", "skillsAndReadiness", "performanceAndImpact", "growthEngine", "alignmentAndMarket"],
    },
  }
);
