import { catchAsync } from "../utils/error.js";
import { createError } from "../utils/createError.js";
import { getUserSettings } from "../services/user.settings.service.js";
import {
  createOrUpdateCareerGoals,
  getCareerGoals,
  updateMilestoneAndGoalProgress,
  markGoalAsCompleted,
  createSingleCareerGoal,
} from "../services/careerGoals.service.js";
import { careerGoalsPrompt } from "../llmPrompts/careerGoalsPrompt.js";
import { singleGoalPrompt } from "../llmPrompts/singleGoalPrompt.js";
import { getLLMResponse } from "../lib/llmConfig.js";
import { freePlanCareerGoalsDto, premiumPlanCareerGoalsDto } from "../dtos/careerGoals.dto.js";
import { isAllowCareerGoals } from "../services/payment.service.js";

export const generateCareerGoals = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const userSettings = await getUserSettings(userId);

  if (!userSettings.resume_content) {
    return next(createError(400, "No resume content found in user settings"));
  }
  if (!userSettings.career_blueprint) {
    return next(createError(400, "No career blueprint found in user settings"));
  }

  const goalsInfo = JSON.parse(userSettings.career_blueprint).goals;
  const systemPrompt = careerGoalsPrompt(userSettings.resume_content, JSON.parse(userSettings.resume), goalsInfo);
  const goalsResult = await getLLMResponse({ systemPrompt, messages: [] });
  const parsedGoals = JSON.parse(goalsResult);
  const response = await createOrUpdateCareerGoals(userId, parsedGoals);
  res.status(201).json({
    success: true,
    message: "Goals generated successfully",
  });
});

export const getCareerGoalsData = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const allow = await isAllowCareerGoals(userId);

  const careerGoals = await getCareerGoals(userId);
  if (careerGoals && careerGoals.length > 0) {
    return res.status(200).json({
      success: true,
      data: allow ? premiumPlanCareerGoalsDto(careerGoals) : freePlanCareerGoalsDto(careerGoals),
    });
  }

  // If goals not found, generate them
  const userSettings = await getUserSettings(userId);
  if (!userSettings.resume_content) {
    return next(createError(400, "No resume content found in user settings"));
  }

  if (!userSettings.career_blueprint) {
    return next(createError(400, "No career blueprint found in user settings"));
  }

  const goalsInfo = JSON.parse(userSettings.career_blueprint).goals;
  const systemPrompt = careerGoalsPrompt(userSettings.resume_content, JSON.parse(userSettings.resume), goalsInfo);
  const goalsResult = await getLLMResponse({ systemPrompt, messages: [] });
  const parsedGoals = JSON.parse(goalsResult);
  const response = await createOrUpdateCareerGoals(userId, parsedGoals);
  res.status(200).json({
    success: true,
    data: allow ? premiumPlanCareerGoalsDto(response) : freePlanCareerGoalsDto(response),
  });
});

export const updateMilestoneStatus = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const { goalId, milestoneId } = req.params;
  const { completion_status } = req.body;

  // Check if user has premium access for milestone updates
  const allow = await isAllowCareerGoals(userId);
  if (!allow) {
    return next(createError(403, "Premium subscription required to update milestone status"));
  }

  if (typeof completion_status !== "boolean") {
    return next(createError(400, "completion_status must be a boolean value"));
  }

  const updatedGoal = await updateMilestoneAndGoalProgress(userId, goalId, parseInt(milestoneId), completion_status);

  if (!updatedGoal) {
    return next(createError(404, "Goal or milestone not found"));
  }

  res.status(200).json({
    success: true,
    message: "Milestone status updated successfully",
    data: premiumPlanCareerGoalsDto([updatedGoal]).career_goals[0],
  });
});

export const completeGoal = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const { goalId } = req.params;
  const allow = await isAllowCareerGoals(userId);

  const updatedGoal = await markGoalAsCompleted(userId, goalId);
  if (!updatedGoal) {
    return next(createError(404, "Goal not found"));
  }
  res.status(200).json({
    success: true,
    message: "Goal marked as completed successfully",
    data: allow ? premiumPlanCareerGoalsDto([updatedGoal]).career_goals[0] : freePlanCareerGoalsDto([updatedGoal]).career_goals[0],
  });
});

export const createSingleGoal = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const { goal_title, goal_description, goal_deadline, goal_successpoints } = req.body;
  const allow = await isAllowCareerGoals(userId);

  const userSettings = await getUserSettings(userId);
  if (!userSettings.resume_content) {
    return next(createError(400, "No resume content found in user settings"));
  }

  const goalInfo = {
    goal_title,
    goal_description,
    goal_deadline,
    goal_successpoints,
  };

  const systemPrompt = singleGoalPrompt(userSettings.resume_content, JSON.parse(userSettings.resume), goalInfo);
  const llmResult = await getLLMResponse({ systemPrompt, messages: [] });

  let parsedGoal = JSON.parse(llmResult);

  const createdGoal = await createSingleCareerGoal(userId, parsedGoal);

  res.status(201).json({
    success: true,
    data: allow ? premiumPlanCareerGoalsDto([createdGoal]).career_goals[0] : freePlanCareerGoalsDto([createdGoal]).career_goals[0],
  });
});
