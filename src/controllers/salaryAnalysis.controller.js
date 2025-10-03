import { catchAsync } from "../utils/error.js";
import { createError } from "../utils/createError.js";
import { getUserSettings } from "../services/user.settings.service.js";
import { createOrUpdateSalaryAnalysis, getSalaryAnalysis } from "../services/salaryAnalysis.service.js";
import { salaryAnalysisPrompt } from "../llmPrompts/salaryAnalysisPrompt.js";
import { salaryNegotiationPrompt } from "../llmPrompts/salaryNegotiationPrompt.js";
import { salaryPushbackPrompt } from "../llmPrompts/salaryPushbackPrompt.js";
import { salaryCounterPushbackPrompt } from "../llmPrompts/salaryCounterPushbackPrompt.js";
import { salaryStrategicPlanPrompt } from "../llmPrompts/salaryStrategicPlanPrompt.js";
import { getLLMResponse } from "../lib/llmConfig.js";
import { freePlanSalaryAnalysisDto, premiumPlanSalaryAnalysisDto } from "../dtos/salary.dto.js";
import { isAllowSalaryNegotiationStrategy } from "../services/payment.service.js";

export const generateSalaryAnalysis = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const userSettings = await getUserSettings(userId);
  const resumeObj = JSON.parse(userSettings.resume);
  const careerBlueprintObj = JSON.parse(userSettings.career_blueprint);
  if (!userSettings.resume_content) {
    return next(createError(400, "No resume content found in user settings"));
  }
  if (!resumeObj?.job_information?.location) {
    return next(createError(400, "Job location not found in user settings"));
  }
  if (!careerBlueprintObj?.market_view) {
    return next(createError(400, "Salary data not found in user settings"));
  }

  // Generate salary analysis
  const systemPrompt = salaryAnalysisPrompt({
    resumeText: userSettings.resume_content,
    resumeData: JSON.parse(userSettings.resume),
    location: resumeObj?.job_information?.location,
    salaryInfo: careerBlueprintObj?.market_view,
  });
  const analysisResult = await getLLMResponse({ systemPrompt, messages: [] });
  console.log("salary analysis", analysisResult);
  const parsedAnalysis = JSON.parse(analysisResult);

  // Start both promises (no await yet)
  const strategicPlanPromise = getLLMResponse({
    systemPrompt: salaryStrategicPlanPrompt({
      resumeText: userSettings.resume_content,
      resumeData: JSON.parse(userSettings.resume),
      location: resumeObj?.job_information?.location,
      salaryAnalysisData: parsedAnalysis,
    }),
    messages: [],
  });

  const negotiationChainPromise = (async () => {
    const negotiationPrompt = salaryNegotiationPrompt({
      resumeText: userSettings.resume_content,
      resumeData: JSON.parse(userSettings.resume),
      location: resumeObj?.job_information?.location,
      salaryAnalysisData: parsedAnalysis,
    });
    const negotiationScripts = await getLLMResponse({ systemPrompt: negotiationPrompt, messages: [] });
    console.log("negotiation scripts", negotiationScripts);
    const parsedNegotiation = JSON.parse(negotiationScripts);

    const pushbackPrompt = salaryPushbackPrompt({
      resumeText: userSettings.resume_content,
      resumeData: JSON.parse(userSettings.resume),
      location: resumeObj?.job_information?.location,
      salaryAnalysisData: parsedAnalysis,
      negotiationScripts: parsedNegotiation,
    });
    const pushbackScenarios = await getLLMResponse({ systemPrompt: pushbackPrompt, messages: [] });
    console.log("pushback scripts", pushbackScenarios);
    const parsedPushback = JSON.parse(pushbackScenarios);

    const counterPushbackPrompt = salaryCounterPushbackPrompt({
      resumeText: userSettings.resume_content,
      resumeData: JSON.parse(userSettings.resume),
      location: resumeObj?.job_information?.location,
      salaryAnalysisData: parsedAnalysis,
      negotiationScripts: parsedNegotiation,
      pushbackResponses: parsedPushback,
    });
    const counterPushbackResponses = await getLLMResponse({ systemPrompt: counterPushbackPrompt, messages: [] });
    console.log("counter pushback scripts", counterPushbackResponses);
    const parsedCounterPushback = JSON.parse(counterPushbackResponses);

    return {
      negotiation_scripts: parsedNegotiation.scripts,
      pushback_scripts: parsedPushback.pushback_responses,
      counter_pushback_scripts: parsedCounterPushback.counter_pushback_responses,
    };
  })();

  // Now run them in parallel
  const [strategicPlanResult, negotiationChain] = await Promise.all([strategicPlanPromise, negotiationChainPromise]);

  // Merge results
  const finalResponse = {
    ...parsedAnalysis,
    strategicPlan: strategicPlanResult,
    ...negotiationChain,
  };

  await createOrUpdateSalaryAnalysis(userId, finalResponse);

  res.status(201).json({
    success: true,
    message: "Salary analysis generated successfully",
    data: {
      salaryAnalysis: finalResponse,
    },
  });
});

export const getSalaryAnalysisData = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const allow = await isAllowSalaryNegotiationStrategy(userId);
  const salaryAnalysis = await getSalaryAnalysis(userId);
  if (salaryAnalysis) {
    return res.status(200).json({
      success: true,
      data: allow ? premiumPlanSalaryAnalysisDto(salaryAnalysis.analysis) : freePlanSalaryAnalysisDto(salaryAnalysis.analysis),
    });
  }

  const userSettings = await getUserSettings(userId);
  const resumeObj = JSON.parse(userSettings.resume);
  const careerBlueprintObj = JSON.parse(userSettings.career_blueprint);
  if (!userSettings.resume_content) {
    return next(createError(400, "No resume content found in user settings"));
  }
  if (!resumeObj?.job_information?.location) {
    return next(createError(400, "Job location not found in user settings"));
  }
  if (!careerBlueprintObj?.market_view) {
    return next(createError(400, "Salary data not found in user settings"));
  }

  // Generate salary analysis
  const systemPrompt = salaryAnalysisPrompt({
    resumeText: userSettings.resume_content,
    resumeData: userSettings.resume,
    location: resumeObj?.job_information?.location,
    salaryInfo: careerBlueprintObj?.market_view,
  });
  const analysisResult = await getLLMResponse({ systemPrompt, messages: [] });
  console.log("salary analysis", analysisResult);
  const parsedAnalysis = JSON.parse(analysisResult);

  // Start both promises (no await yet)
  const strategicPlanPromise = getLLMResponse({
    systemPrompt: salaryStrategicPlanPrompt({
      resumeText: userSettings.resume_content,
      resumeData: JSON.parse(userSettings.resume),
      location: resumeObj?.job_information?.location,
      salaryAnalysisData: parsedAnalysis,
    }),
    messages: [],
  });

  const negotiationChainPromise = (async () => {
    const negotiationPrompt = salaryNegotiationPrompt({
      resumeText: userSettings.resume_content,
      resumeData: JSON.parse(userSettings.resume),
      location: resumeObj?.job_information?.location,
      salaryAnalysisData: parsedAnalysis,
    });
    const negotiationScripts = await getLLMResponse({ systemPrompt: negotiationPrompt, messages: [] });
    console.log("negotiation scripts", negotiationScripts);
    const parsedNegotiation = JSON.parse(negotiationScripts);

    const pushbackPrompt = salaryPushbackPrompt({
      resumeText: userSettings.resume_content,
      resumeData: JSON.parse(userSettings.resume),
      location: resumeObj?.job_information?.location,
      salaryAnalysisData: parsedAnalysis,
      negotiationScripts: parsedNegotiation,
    });
    const pushbackScenarios = await getLLMResponse({ systemPrompt: pushbackPrompt, messages: [] });
    console.log("pushback scripts", pushbackScenarios);
    const parsedPushback = JSON.parse(pushbackScenarios);

    const counterPushbackPrompt = salaryCounterPushbackPrompt({
      resumeText: userSettings.resume_content,
      resumeData: JSON.parse(userSettings.resume),
      location: resumeObj?.job_information?.location,
      salaryAnalysisData: parsedAnalysis,
      negotiationScripts: parsedNegotiation,
      pushbackResponses: parsedPushback,
    });
    const counterPushbackResponses = await getLLMResponse({ systemPrompt: counterPushbackPrompt, messages: [] });
    console.log("counter pushback scripts", counterPushbackResponses);
    const parsedCounterPushback = JSON.parse(counterPushbackResponses);

    return {
      negotiation_scripts: parsedNegotiation.scripts,
      pushback_scripts: parsedPushback.pushback_responses,
      counter_pushback_scripts: parsedCounterPushback.counter_pushback_responses,
    };
  })();

  // Now run them in parallel
  const [strategicPlanResult, negotiationChain] = await Promise.all([strategicPlanPromise, negotiationChainPromise]);

  // Merge results
  const finalResponse = {
    ...parsedAnalysis,
    strategicPlan: strategicPlanResult,
    ...negotiationChain,
  };

  await createOrUpdateSalaryAnalysis(userId, finalResponse);

  res.status(200).json({
    success: true,
    data: allow ? premiumPlanSalaryAnalysisDto(finalResponse) : freePlanSalaryAnalysisDto(finalResponse),
  });
});
