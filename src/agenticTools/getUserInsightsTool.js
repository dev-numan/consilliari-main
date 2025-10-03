import { tool } from "@langchain/core/tools";
import { getUserSettings } from "../services/user.settings.service.js";

export const getUserInsights = tool(
  async ({ userId }) => {
    try {
      const userSettings = await getUserSettings(userId);
      const careerBluePrint = JSON.parse(userSettings?.career_blueprint);
      const userInsights = {
        challenges_faced_in_achieveing_goals: careerBluePrint?.goals?.challenges_for_goals,
        relationship_with_manager: careerBluePrint?.leadership_capabilities?.relation_with_manager,
        perceive_as_a_leader: careerBluePrint?.leadership_capabilities?.perceive_as_a_leader,
        self_leadership_assessment: careerBluePrint?.leadership_capabilities?.self_leadership_assessment,
        growth_in_responsibility: careerBluePrint?.momentum?.growth_in_responsibility,
        personal_alignment_fulfilment: careerBluePrint?.momentum?.personal_alignment_fulfilment,
        readiness_for_next_role: careerBluePrint?.work_style?.readiness_for_next_goal,
      };
      return JSON.stringify(userInsights);
    } catch (error) {
      return `Error getting user insights: ${error.message}`;
    }
  },
  {
    name: "getUserInsights",
    description:
      "Returns key insights from the user's career blueprint, including leadership perception, career momentum, personal alignment, and readiness for next steps.",
    schema: {
      type: "object",
      properties: {
        userId: { type: "string", description: "Unique user id of the user" },
      },
      required: ["userId"],
    },
  }
);
