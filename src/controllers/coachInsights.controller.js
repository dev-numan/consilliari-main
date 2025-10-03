import { catchAsync } from "../utils/error.js";
import { getAllUsersWithMessages, saveUserInsights, getUserInsights, updateGoalGenerated } from "../services/coachInsights.service.js";
import { getLLMResponse } from "../lib/llmConfig.js";
import { generateConversationSummaryPrompt } from "../llmPrompts/coachInsightsPrompt.js";
import { createError } from "../utils/createError.js";

export const generateCoachInsights = catchAsync(async (req, res) => {
  const token = req.headers.authorization;
  if (token !== process.env.CRON_JOB_TOKEN) {
    console.log("Unauthorized to generate coach insights");
    return res.status(403).json({ error: "Unauthorized to generate coach insights" });
  }
  console.log("Starting coach insights generation for all users...");

  // Get all users with their messages
  const usersWithMessages = await getAllUsersWithMessages();
  console.log(`Found ${usersWithMessages.length} users with messages`);

  let processedCount = 0;
  let errorCount = 0;

  // Process each user
  for (const user of usersWithMessages) {
    console.log(`Processing insights for user: ${user.id}`);

    if (!user.Message || user.Message.length === 0) {
      console.log(`No messages found for user: ${user.id}`);
      continue;
    }

    console.log(`Generating insights for conversation with ${user.Message.length} messages`);

    // Get the prompt and call LLM directly - pass messages array directly
    const prompt = generateConversationSummaryPrompt(user.Message);

    const insightsResponse = await getLLMResponse({
      systemPrompt: prompt,
      messages: [],
      model: "gpt-4o",
    });

    // Save the insights to database
    await saveUserInsights(user.id, insightsResponse);

    processedCount++;
    console.log(`✓ Successfully processed user: ${user.id}`);
  }

  res.status(200).json({
    success: true,
    message: "Coach insights generation completed",
    data: {
      totalUsers: usersWithMessages.length,
      processedSuccessfully: processedCount,
      errors: errorCount,
    },
  });
});

export const getUserCoachInsights = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const userInsights = await getUserInsights(userId);

  if (!userInsights) {
    return next(createError(404, "No insights found"));
  }

  return res.status(200).json({
    success: true,
    message: "Coach insights retrieved successfully",
    data: {
      insights: JSON.parse(userInsights.insights),
    },
  });
});

export const updateGoalAsGenerated = catchAsync(async (req, res) => {
  const userId = req.user.id;
  const { goal_id } = req.body;

  const userInsights = await getUserInsights(userId);

  if (!userInsights) {
    return res.status(404).json({
      success: false,
      message: "No insights found for this user",
    });
  }
  const insights = JSON.parse(userInsights.insights);

  if (!insights.suggested_goals || !Array.isArray(insights.suggested_goals)) {
    return res.status(404).json({
      success: false,
      message: "No goals found in insights",
    });
  }

  const goalIndex = insights.suggested_goals.findIndex((goal) => goal.goal_id === goal_id);
  if (goalIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Goal not found",
    });
  }

  insights.suggested_goals[goalIndex].generated = true;
  await updateGoalGenerated(userId, JSON.stringify(insights));

  return res.status(200).json({
    success: true,
    message: "Goal updated successfully",
    data: {
      updatedInsights: insights,
    },
  });
});
