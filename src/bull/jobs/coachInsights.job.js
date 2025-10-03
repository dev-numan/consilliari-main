import { getAllUsersWithMessages, saveUserInsights } from "../../services/coachInsights.service.js";
import { generateConversationSummaryPrompt } from "../../llmPrompts/coachInsightsPrompt.js";
import { getLLMResponse } from "../../lib/llmConfig.js";

export const generateCoachInsightsJob = async () => {
  console.log("Starting coach insights generation...");

  const usersWithMessages = await getAllUsersWithMessages();
  console.log(`Found ${usersWithMessages.length} users with messages`);

  let processedCount = 0;
  let errorCount = 0;

  for (const user of usersWithMessages) {
    try {
      console.log(`Processing insights for user: ${user.id}`);

      if (!user.Message || user.Message.length === 0) {
        console.log(`No messages for user: ${user.id}`);
        continue;
      }

      const prompt = generateConversationSummaryPrompt(user.Message);

      const insightsResponse = await getLLMResponse({
        systemPrompt: prompt,
        messages: [],
        model: "gpt-4o",
      });

      await saveUserInsights(user.id, insightsResponse);

      processedCount++;
      console.log(`✓ Success for user: ${user.id}`);
    } catch (error) {
      console.error(`✗ Error for user ${user.id}:`, error);
      errorCount++;
    }
  }

  console.log(`Coach insights completed. Success: ${processedCount}, Errors: ${errorCount}`);
};
