import { catchAsync } from "../utils/error.js";
import { createError } from "../utils/createError.js";
import { getUserSettings } from "../services/user.settings.service.js";
import { createOrUpdateCareerRoadmap, getCareerRoadmap } from "../services/careerRoadmap.service.js";
import { generateRoadmapPrompt } from "../llmPrompts/careerRoadmapPrompt.js";
import { getLLMResponse } from "../lib/llmConfig.js";
import { isAllowCareerRoadmap } from "../services/payment.service.js";
import { freePlanCareerRoadmapDto, premiumPlanCareerRoadmapDto } from "../dtos/careerRoadmap.dto.js";

export const generateCareerRoadmap = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const userSettings = await getUserSettings(userId);

  if (!userSettings.resume_content) {
    return next(createError(400, "No resume content found in user settings"));
  }
  if (!userSettings.career_blueprint) {
    return next(createError(400, "No career blueprint found in user settings"));
  }
  if (!userSettings.momentum) {
    return next(createError(400, "No momentum & engagement data found in user settings"));
  }

  const careerBlueprint = JSON.parse(userSettings.career_blueprint);
  const goals = careerBlueprint.goals;
  const momentum = careerBlueprint.momentum;

  const systemPrompt = generateRoadmapPrompt(userSettings.resume_content, JSON.parse(userSettings.resume), goals, momentum);
  const roadmapResult = await getLLMResponse({ systemPrompt, messages: [] });
  const parsedRoadmap = JSON.parse(roadmapResult);
  await createOrUpdateCareerRoadmap(userId, parsedRoadmap);

  res.status(201).json({
    success: true,
    message: "Roadmap generated successfully",
  });
});

export const getCareerRoadmapData = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const allow = await isAllowCareerRoadmap(userId);
  const roadmap = await getCareerRoadmap(userId);

  if (roadmap) {
    return res.status(200).json({
      success: true,
      data: allow ? premiumPlanCareerRoadmapDto(roadmap) : freePlanCareerRoadmapDto(roadmap),
    });
  }
  // If not found, generate
  const userSettings = await getUserSettings(userId);
  if (!userSettings.resume_content) {
    return next(createError(400, "No resume content found in user settings"));
  }
  if (!userSettings.career_blueprint) {
    return next(createError(400, "No career blueprint found in user settings"));
  }
  const careerBlueprint = JSON.parse(userSettings.career_blueprint);
  const goals = careerBlueprint.goals;
  const momentum = careerBlueprint.momentum;
  const systemPrompt = generateRoadmapPrompt(userSettings.resume_content, JSON.parse(userSettings.resume), goals, momentum);
  const roadmapResult = await getLLMResponse({ systemPrompt, messages: [] });
  const parsedRoadmap = JSON.parse(roadmapResult);
  await createOrUpdateCareerRoadmap(userId, parsedRoadmap);
  res.status(200).json({
    success: true,
    data: allow ? premiumPlanCareerRoadmapDto(parsedRoadmap) : freePlanCareerRoadmapDto(parsedRoadmap),
  });
});

export const updateRoadmapMilestoneStatus = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const { goalId, milestoneId } = req.params;
  const { completion_status } = req.body;

  const allow = await isAllowCareerRoadmap(userId);
  if (!allow) {
    return next(createError(403, "Premium subscription required to update milestone status"));
  }

  if (typeof completion_status !== "boolean") {
    return next(createError(400, "completion_status must be a boolean value"));
  }

  // Fetch roadmap
  const roadmap = await getCareerRoadmap(userId);
  if (!roadmap || !roadmap.career_roadmap) {
    return next(createError(404, "Career roadmap not found"));
  }

  // Find first 'next' step
  const steps = roadmap.career_roadmap;
  const nextStepIndex = steps.findIndex((step) => step.type === "next");
  if (nextStepIndex === -1) {
    return next(createError(404, "No 'next' step found in roadmap"));
  }
  const nextStep = steps[nextStepIndex];

  // Find goal and milestone
  const goal = (nextStep.goals || []).find((g) => g.goal_id === parseInt(goalId));
  if (!goal) {
    return next(createError(404, "Goal not found in next step"));
  }
  const milestone = (goal.milestones || []).find((m) => m.milestone_id === parseInt(milestoneId));
  if (!milestone) {
    return next(createError(404, "Milestone not found in goal"));
  }
  milestone.milestone_completion_status = completion_status;

  // Save updated roadmap
  await createOrUpdateCareerRoadmap(userId, { career_roadmap: steps });

  res.status(200).json({
    success: true,
    message: "Milestone status updated successfully",
    data: premiumPlanCareerRoadmapDto({ career_roadmap: steps }),
  });
});

export const acknowledgePromotion = catchAsync(async (req, res, next) => {
  const userId = req.user.id;

  const allow = await isAllowCareerRoadmap(userId);
  if (!allow) {
    return next(createError(403, "Premium subscription required to acknowledge promotion"));
  }

  // Fetch roadmap
  const roadmap = await getCareerRoadmap(userId);
  if (!roadmap || !roadmap.career_roadmap) {
    return next(createError(404, "Career roadmap not found"));
  }

  // Find first 'next' step
  const steps = roadmap.career_roadmap;
  const nextStepIndex = steps.findIndex((step) => step.type === "next");
  if (nextStepIndex === -1) {
    return next(createError(404, "No 'next' step found in roadmap"));
  }
  const nextStep = steps[nextStepIndex];

  // Check if all goals and milestones in this step are completed
  const allGoalsCompleted = (nextStep.goals || []).every((g) => (g.milestones || []).every((m) => m.milestone_completion_status === true));

  if (!allGoalsCompleted) {
    return next(createError(400, "Cannot promote: not all goals and milestones are completed"));
  }

  // Set this step as current, previous current as past
  const currentStepIndex = steps.findIndex((step) => step.type === "current");
  if (currentStepIndex !== -1) {
    steps[currentStepIndex].type = "past";
  }
  steps[nextStepIndex].type = "current";

  // Save updated roadmap
  await createOrUpdateCareerRoadmap(userId, { career_roadmap: steps });

  res.status(200).json({
    success: true,
    message: "Role promotion acknowledged successfully",
    data: premiumPlanCareerRoadmapDto({ career_roadmap: steps }),
  });
});
