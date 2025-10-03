import { catchAsync } from "../utils/error.js";
import { createError } from "../utils/createError.js";
import pdfParse from "pdf-parse";
import { getLLMResponse } from "../lib/llmConfig.js";
import { cosAnalysisWithTools } from "../lib/cosLangchainSetup.js";
import { cvParsingLLMPrompt } from "../lib/cvParsingLLMPrompt.js";
import { updateUserSettings, getUserSettings } from "../services/user.settings.service.js";
import { updateUserProfile, updateUserOnboardingStep } from "../services/auth.service.js";
import { onboardingDto } from "../dtos/onboarding.dto.js";
import { resumeAnalysisPrompt, updateResumeAnalysisPrompt } from "../llmPrompts/resumeAnalysisPrompt.js";
import { createOrUpdateResumeAnalysis, getResumeAnalysis } from "../services/resumeAnalysis.service.js";
import { sanitizedText } from "../utils/sanitizedText.js";
import { updateSalaryAnalysisPrompt } from "../llmPrompts/salaryAnalysisPrompt.js";
import { createOrUpdateSalaryAnalysis, getSalaryAnalysis } from "../services/salaryAnalysis.service.js";
import { updateCareerGoalsPrompt } from "../llmPrompts/careerGoalsPrompt.js";
import { createOrUpdateCareerGoals, getCareerGoals } from "../services/careerGoals.service.js";
import { updatedCosPrompt, detailedPillarAnalysisPrompt } from "../llmPrompts/cosPrompt.js";
import { createOrUpdateCOSAnalysis } from "../services/cosAnalysis.service.js";
import { getCOSAnalysis } from "../services/cosAnalysis.service.js";
import { premiumPlanCareerGoalsDto } from "../dtos/careerGoals.dto.js";
import { premiumPlanCOSAnalysisDto } from "../dtos/cosAnalysis.dto.js";
import { updatedRoadmapPrompt } from "../llmPrompts/careerRoadmapPrompt.js";
import { createOrUpdateCareerRoadmap, getCareerRoadmap } from "../services/careerRoadmap.service.js";
import { premiumPlanResumeAnalysisDto } from "../dtos/resumeAnalysis.dto.js";
import { careerGoalsPrompt } from "../llmPrompts/careerGoalsPrompt.js";
import { salaryAnalysisPrompt } from "../llmPrompts/salaryAnalysisPrompt.js";
import { salaryStrategicPlanPrompt } from "../llmPrompts/salaryStrategicPlanPrompt.js";
import { salaryNegotiationPrompt } from "../llmPrompts/salaryNegotiationPrompt.js";
import { salaryPushbackPrompt } from "../llmPrompts/salaryPushbackPrompt.js";
import { salaryCounterPushbackPrompt } from "../llmPrompts/salaryCounterPushbackPrompt.js";
import { cosPrompt } from "../llmPrompts/cosPrompt.js";
import { generateRoadmapPrompt } from "../llmPrompts/careerRoadmapPrompt.js";
import { premiumPlanCareerRoadmapDto } from "../dtos/careerRoadmap.dto.js";
import {
  cancelOnboardingAbandonmentEmails,
  schedule7dLoginCoachUnusedEmail,
  sendPlatformTourEmail,
  schedule14dSalaryTabUnusedEmail,
  schedule14dCareerGoalsTabUnusedEmail,
  schedule14dCareerRoadmapTabUnusedEmail,
} from "../services/emailnotification.service.js";
import { premiumPlanSalaryAnalysisDto } from "../dtos/salary.dto.js";
export const parseCV = catchAsync(async (req, res, next) => {
  const dataBuffer = req.file.buffer;

  const parsed = await pdfParse(dataBuffer);
  let cvText = parsed.text;
  cvText = sanitizedText(cvText);
  const systemPrompt = cvParsingLLMPrompt(cvText);
  let llmResponse = await getLLMResponse({
    systemPrompt,
    messages: [],
  });
  const userSettings = await updateUserSettings(req.user.id, { resume_content: cvText, resume: llmResponse });
  res.status(200).json({
    success: true,
    message: "CV parsed successfully",
    data: onboardingDto(userSettings),
  });
});

export const completeOnboarding = catchAsync(async (req, res) => {
  const { resume, career_blueprint } = req.body;
  await updateUserSettings(req.user.id, {
    resume: JSON.stringify(resume),
    career_blueprint: JSON.stringify(career_blueprint),
  });

  await updateUserProfile(req.user.id, {
    is_onboarding_completed: true,
  });

  const userSettings = await getUserSettings(req.user.id);

  const careerBlueprint = JSON.parse(userSettings.career_blueprint);
  const parsedResume = JSON.parse(userSettings.resume);
  const location = parsedResume.job_information?.location;
  const marketView = careerBlueprint.market_view;
  const systemPrompt = salaryAnalysisPrompt({
    resumeText: userSettings.resume_content,
    resumeData: parsedResume,
    location: location,
    salaryInfo: marketView,
  });
  const salaryAnalysisResult = await getLLMResponse({ systemPrompt, messages: [] });
  const parsedSalaryAnalysis = JSON.parse(salaryAnalysisResult);
  const marketPercentileData = parsedSalaryAnalysis.market_percentiles;
  console.log("percentile data", marketPercentileData);
  // Run all five LLM analyses in parallel
  await Promise.allSettled([
    // Resume Analysis
    (async () => {
      const isResumeAnalysisExist = await getResumeAnalysis(req.user.id);
      if (isResumeAnalysisExist) return;
      const resumeAnalysisPromptText = resumeAnalysisPrompt(userSettings.resume_content, parsedResume);
      const analysisResult = await getLLMResponse({ systemPrompt: resumeAnalysisPromptText, messages: [] });
      const parsedAnalysis = JSON.parse(analysisResult);
      await createOrUpdateResumeAnalysis(req.user.id, parsedAnalysis);
    })(),

    // Career Goals Analysis
    (async () => {
      const systemPrompt = careerGoalsPrompt(userSettings.resume_content, parsedResume, careerBlueprint.goals);
      const goalsResult = await getLLMResponse({ systemPrompt, messages: [] });
      const parsedGoals = JSON.parse(goalsResult);
      await createOrUpdateCareerGoals(req.user.id, parsedGoals);
    })(),

    // Salary Analysis
    (async () => {
      // Start both promises (no await yet)
      const strategicPlanPromise = getLLMResponse({
        systemPrompt: salaryStrategicPlanPrompt({
          resumeText: userSettings.resume_content,
          resumeData: parsedResume,
          location: location,
          salaryAnalysisData: parsedSalaryAnalysis,
        }),
        messages: [],
      });

      const negotiationChainPromise = (async () => {
        const negotiationPrompt = salaryNegotiationPrompt({
          resumeText: userSettings.resume_content,
          resumeData: parsedResume,
          location: location,
          salaryAnalysisData: parsedSalaryAnalysis,
        });
        const negotiationScripts = await getLLMResponse({ systemPrompt: negotiationPrompt, messages: [] });
        console.log("negotiation scripts", negotiationScripts);
        const parsedNegotiation = JSON.parse(negotiationScripts);

        const pushbackPrompt = salaryPushbackPrompt({
          resumeText: userSettings.resume_content,
          resumeData: parsedResume,
          location: location,
          salaryAnalysisData: parsedSalaryAnalysis,
          negotiationScripts: parsedNegotiation,
        });
        const pushbackScenarios = await getLLMResponse({ systemPrompt: pushbackPrompt, messages: [] });
        console.log("pushback scripts", pushbackScenarios);
        const parsedPushback = JSON.parse(pushbackScenarios);

        const counterPushbackPrompt = salaryCounterPushbackPrompt({
          resumeText: userSettings.resume_content,
          resumeData: parsedResume,
          location: location,
          salaryAnalysisData: parsedSalaryAnalysis,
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
        ...parsedSalaryAnalysis,
        strategicPlan: strategicPlanResult,
        ...negotiationChain,
      };
      await createOrUpdateSalaryAnalysis(req.user.id, finalResponse);
    })(),

    // COS Analysis
    (async () => {
      const systemPrompt = cosPrompt(userSettings.resume_content, parsedResume, careerBlueprint, marketPercentileData);
      const analysisResult = await cosAnalysisWithTools(systemPrompt);
      const parsedCOSAnalysis = JSON.parse(analysisResult);
      const pillarPrompt = detailedPillarAnalysisPrompt(userSettings.resume_content, parsedResume, careerBlueprint, parsedCOSAnalysis, marketPercentileData);
      const pillarResult = await getLLMResponse({ systemPrompt: pillarPrompt, messages: [] });
      const parsedPillarAnalysis = JSON.parse(pillarResult);
      // Combine both results
      const combinedResult = {
        ...parsedCOSAnalysis,
        ...parsedPillarAnalysis,
      };

      await createOrUpdateCOSAnalysis(req.user.id, combinedResult);
    })(),

    // Career Roadmap Analysis
    (async () => {
      const careerBlueprint = JSON.parse(userSettings.career_blueprint);
      const systemPrompt = generateRoadmapPrompt(userSettings.resume_content, JSON.parse(userSettings.resume), careerBlueprint.goals, careerBlueprint.momentum);
      const roadmapResult = await getLLMResponse({ systemPrompt, messages: [] });
      const parsedRoadmap = JSON.parse(roadmapResult);
      await createOrUpdateCareerRoadmap(req.user.id, parsedRoadmap);
    })(),
  ]);

  res.status(200).json({
    success: true,
    message: "Onboarding completed successfully",
  });

  // Send immediate platform tour email
  sendPlatformTourEmail(req.user.id, req.user.email, req.user?.user_metadata?.full_name);

  // Cancel any pending onboarding abandonment emails
  cancelOnboardingAbandonmentEmails(req.user.id);

  // Schedule 7-day troubleshooting email
  schedule7dLoginCoachUnusedEmail(req.user.id, req.user.email, req.user?.user_metadata?.full_name);

  // Schedule 14-day salary tab unused email
  schedule14dSalaryTabUnusedEmail(req.user.id, req.user.email, req.user?.user_metadata?.full_name);

  // Schedule 14-day career goals tab unused email
  schedule14dCareerGoalsTabUnusedEmail(req.user.id, req.user.email, req.user?.user_metadata?.full_name);

  // Schedule 14-day career roadmap tab unused email
  schedule14dCareerRoadmapTabUnusedEmail(req.user.id, req.user.email, req.user?.user_metadata?.full_name);
});

export const getOnboardingData = catchAsync(async (req, res, next) => {
  const userSettings = await getUserSettings(req.user.id);

  if (!userSettings) {
    return next(createError(404, "Onboarding data not found"));
  }

  res.status(200).json({
    success: true,
    message: "Onboarding data retrieved successfully",
    data: onboardingDto(userSettings),
  });
});

export const updateMarketView = catchAsync(async (req, res, next) => {
  const market_view = req.body;

  // Get current settings first
  const currentSettings = await getUserSettings(req.user.id);
  if (!currentSettings || !currentSettings.career_blueprint) {
    return next(createError(404, "Career blueprint not found"));
  }

  // Parse current data
  const currentCareerBlueprint = JSON.parse(currentSettings.career_blueprint);
  const currentResume = JSON.parse(currentSettings.resume);

  // Create updated career blueprint with new market view (preserve original)
  const updatedCareerBlueprint = {
    ...currentCareerBlueprint,
    market_view: market_view,
  };

  // Save updated settings to database
  await updateUserSettings(req.user.id, {
    career_blueprint: JSON.stringify(updatedCareerBlueprint),
  });

  const [previousSalaryAnalysis, previousCOSAnalysis] = await Promise.all([getSalaryAnalysis(req.user.id), getCOSAnalysis(req.user.id)]);

  if (previousSalaryAnalysis && previousCOSAnalysis) {
    const location = currentResume.job_information?.location;
    const refinedPrevCOSAnalysis = previousCOSAnalysis.analysis;
    delete refinedPrevCOSAnalysis.detailed_pillar_analysis;

    // Run salary analysis and COS analysis in parallel
    const [salaryResult, cosResult] = await Promise.allSettled([
      // Salary Analysis
      (async () => {
        const systemPrompt = updateSalaryAnalysisPrompt({
          resumeText: currentSettings.resume_content,
          resumeData: currentResume,
          location: location,
          previousAnalysis: previousSalaryAnalysis.analysis,
          updatedUserData: market_view,
        });

        const analysisResult = await getLLMResponse({
          systemPrompt,
          messages: [],
        });
        const parsedAnalysis = JSON.parse(analysisResult);

        // Start both promises (no await yet)
        const strategicPlanPromise = getLLMResponse({
          systemPrompt: salaryStrategicPlanPrompt({
            resumeText: currentSettings.resume_content,
            resumeData: currentResume,
            location: location,
            salaryAnalysisData: parsedAnalysis,
          }),
          messages: [],
        });

        const negotiationChainPromise = (async () => {
          const negotiationPrompt = salaryNegotiationPrompt({
            resumeText: currentSettings.resume_content,
            resumeData: currentResume,
            location: location,
            salaryAnalysisData: parsedAnalysis,
          });
          const negotiationScripts = await getLLMResponse({ systemPrompt: negotiationPrompt, messages: [] });
          console.log("negotiation scripts", negotiationScripts);
          const parsedNegotiation = JSON.parse(negotiationScripts);

          const pushbackPrompt = salaryPushbackPrompt({
            resumeText: currentSettings.resume_content,
            resumeData: currentResume,
            location: location,
            salaryAnalysisData: parsedAnalysis,
            negotiationScripts: parsedNegotiation,
          });
          const pushbackScenarios = await getLLMResponse({ systemPrompt: pushbackPrompt, messages: [] });
          console.log("pushback scripts", pushbackScenarios);
          const parsedPushback = JSON.parse(pushbackScenarios);

          const counterPushbackPrompt = salaryCounterPushbackPrompt({
            resumeText: currentSettings.resume_content,
            resumeData: currentResume,
            location: location,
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
        await createOrUpdateSalaryAnalysis(req.user.id, finalResponse);
        return finalResponse;
      })(),

      // COS Analysis
      (async () => {
        const marketPercentileData = previousSalaryAnalysis.analysis.market_percentiles;
        console.log("market percentile", marketPercentileData);
        const cosSystemPrompt = updatedCosPrompt(
          currentSettings.resume_content,
          currentResume,
          currentCareerBlueprint,
          refinedPrevCOSAnalysis,
          currentSettings.resume_content,
          currentResume,
          updatedCareerBlueprint,
          marketPercentileData
        );
        const cosAnalysisResult = await cosAnalysisWithTools(cosSystemPrompt);
        const parsedCOSAnalysis = JSON.parse(cosAnalysisResult);

        // Generate detailed pillar analysis
        const pillarPrompt = detailedPillarAnalysisPrompt(
          currentSettings.resume_content,
          currentResume,
          updatedCareerBlueprint,
          parsedCOSAnalysis,
          marketPercentileData
        );
        const pillarResult = await getLLMResponse({ systemPrompt: pillarPrompt, messages: [] });
        const parsedPillarAnalysis = JSON.parse(pillarResult);

        // Combine both results
        const combinedCOSResult = {
          ...parsedCOSAnalysis,
          ...parsedPillarAnalysis,
        };

        await createOrUpdateCOSAnalysis(req.user.id, combinedCOSResult);
        return combinedCOSResult;
      })(),
    ]);

    res.status(200).json({
      success: true,
      message: "Market view updated and new salary analysis generated successfully",
      data: {
        salary: premiumPlanSalaryAnalysisDto(salaryResult.value),
        cos: premiumPlanCOSAnalysisDto(cosResult.value),
      },
    });
  } else {
    res.status(200).json({
      success: true,
      message: "Market view updated successfully",
    });
  }
});

export const updateGoalsAndMomentum = catchAsync(async (req, res, next) => {
  const { goals, momentum } = req.body;

  // Get current settings first
  const currentSettings = await getUserSettings(req.user.id);
  if (!currentSettings || !currentSettings.career_blueprint) {
    return next(createError(404, "Career blueprint not found"));
  }

  // Parse current data
  const currentCareerBlueprint = JSON.parse(currentSettings.career_blueprint);
  const currentResume = JSON.parse(currentSettings.resume);

  // Create updated career blueprint with new goals and momentum (preserve original)
  const updatedCareerBlueprint = {
    ...currentCareerBlueprint,
    goals: goals,
    momentum: momentum,
  };

  // Save updated settings to database
  await updateUserSettings(req.user.id, {
    career_blueprint: JSON.stringify(updatedCareerBlueprint),
  });

  const [previousCareerGoals, previousCOSAnalysis, previousSalaryAnalysis] = await Promise.all([
    getCareerGoals(req.user.id),
    getCOSAnalysis(req.user.id),
    getSalaryAnalysis(req.user.id),
  ]);
  if (previousCareerGoals && previousCOSAnalysis) {
    const newCareerInfo = {
      goals: goals,
      momentum: momentum,
    };
    const refinedPrevCOSAnalysis = previousCOSAnalysis.analysis;
    delete refinedPrevCOSAnalysis.detailed_pillar_analysis;

    // Run goals analysis and COS analysis in parallel
    const [goalsResult, cosResult] = await Promise.allSettled([
      // Career Goals Analysis
      (async () => {
        const systemPrompt = updateCareerGoalsPrompt({
          resumeText: currentSettings.resume_content,
          resumeData: currentResume,
          previousGoals: previousCareerGoals,
          careerInfo: newCareerInfo,
        });

        const goalsResult = await getLLMResponse({
          systemPrompt,
          messages: [],
        });

        const parsedGoals = JSON.parse(goalsResult);
        const response = await createOrUpdateCareerGoals(req.user.id, parsedGoals);
        return response;
      })(),

      // COS Analysis
      (async () => {
        const marketPercentileData = previousSalaryAnalysis.analysis.market_percentiles;
        console.log("market percentile", marketPercentileData);
        const cosSystemPrompt = updatedCosPrompt(
          currentSettings.resume_content,
          currentResume,
          currentCareerBlueprint,
          refinedPrevCOSAnalysis,
          currentSettings.resume_content,
          currentResume,
          updatedCareerBlueprint,
          marketPercentileData
        );
        const cosAnalysisResult = await cosAnalysisWithTools(cosSystemPrompt);
        const parsedCOSAnalysis = JSON.parse(cosAnalysisResult);

        // Generate detailed pillar analysis
        const pillarPrompt = detailedPillarAnalysisPrompt(
          currentSettings.resume_content,
          currentResume,
          updatedCareerBlueprint,
          parsedCOSAnalysis,
          marketPercentileData
        );
        const pillarResult = await getLLMResponse({ systemPrompt: pillarPrompt, messages: [] });
        const parsedPillarAnalysis = JSON.parse(pillarResult);

        // Combine both results
        const combinedCOSResult = {
          ...parsedCOSAnalysis,
          ...parsedPillarAnalysis,
        };

        await createOrUpdateCOSAnalysis(req.user.id, combinedCOSResult);
        return combinedCOSResult;
      })(),
    ]);

    res.status(200).json({
      success: true,
      message: "Goals and momentum updated and new career goals generated successfully",
      data: {
        goals: premiumPlanCareerGoalsDto(goalsResult.value),
        cos: premiumPlanCOSAnalysisDto(cosResult.value),
      },
    });
  } else {
    res.status(200).json({
      success: true,
      message: "Goals and momentum updated successfully",
    });
  }
});

export const updateProfileParseCV = catchAsync(async (req, res, next) => {
  const dataBuffer = req.file.buffer;

  const parsed = await pdfParse(dataBuffer);
  let cvText = parsed.text;
  cvText = sanitizedText(cvText);
  const systemPrompt = cvParsingLLMPrompt(cvText);
  let llmResponse = await getLLMResponse({
    systemPrompt,
    messages: [],
  });

  res.status(200).json({
    success: true,
    message: "CV parsed successfully",
    data: {
      resume_content: cvText,
      resume: JSON.parse(llmResponse),
    },
  });
});

export const updateResumeData = catchAsync(async (req, res, next) => {
  const { resume_content, resume } = req.body;

  // Get current settings first
  const currentSettings = await getUserSettings(req.user.id);
  if (!currentSettings || !currentSettings.career_blueprint) {
    return next(createError(404, "Career blueprint not found"));
  }

  // Parse current data
  const currentCareerBlueprint = JSON.parse(currentSettings.career_blueprint);
  const currentResume = JSON.parse(currentSettings.resume);

  // Save updated resume data to database
  await updateUserSettings(req.user.id, {
    resume_content: resume_content ? resume_content : currentSettings?.resume_content,
    resume: JSON.stringify(resume),
  });

  const [previousCareerGoals, previousSalaryAnalysis, previousCOSAnalysis, previousCareerRoadmap, previousResumeAnalysis] = await Promise.all([
    getCareerGoals(req.user.id),
    getSalaryAnalysis(req.user.id),
    getCOSAnalysis(req.user.id),
    getCareerRoadmap(req.user.id),
    getResumeAnalysis(req.user.id),
  ]);

  // Run all analyses in parallel
  const [careerGoalsResult, salaryAnalysisResult, cosAnalysisResult, careerRoadmapResult, resumeAnalysisResult] = await Promise.allSettled([
    // Career Goals Analysis
    (async () => {
      if (!previousCareerGoals) return null;

      const newCareerInfo = {
        goals: currentCareerBlueprint.goals,
        momentum: currentCareerBlueprint.momentum,
      };

      const systemPrompt = updateCareerGoalsPrompt({
        resumeText: resume_content,
        resumeData: resume,
        previousGoals: previousCareerGoals,
        careerInfo: newCareerInfo,
      });

      const goalsResult = await getLLMResponse({
        systemPrompt,
        messages: [],
      });

      const parsedGoals = JSON.parse(goalsResult);
      const response = await createOrUpdateCareerGoals(req.user.id, parsedGoals);
      return response;
    })(),

    // Salary Analysis
    (async () => {
      if (!previousSalaryAnalysis) return null;

      const location = resume.job_information?.location;
      const marketView = currentCareerBlueprint.market_view;

      if (location && marketView) {
        const systemPrompt = salaryAnalysisPrompt({
          resumeText: resume_content,
          resumeData: resume,
          location: location,
          salaryInfo: marketView,
        });
        const analysisResult = await getLLMResponse({ systemPrompt, messages: [] });
        const parsedAnalysis = JSON.parse(analysisResult);

        // Start both promises (no await yet)
        const strategicPlanPromise = getLLMResponse({
          systemPrompt: salaryStrategicPlanPrompt({
            resumeText: resume_content,
            resumeData: resume,
            location: location,
            salaryAnalysisData: parsedAnalysis,
          }),
          messages: [],
        });

        const negotiationChainPromise = (async () => {
          const negotiationPrompt = salaryNegotiationPrompt({
            resumeText: resume_content,
            resumeData: resume,
            location: location,
            salaryAnalysisData: parsedAnalysis,
          });
          const negotiationScripts = await getLLMResponse({ systemPrompt: negotiationPrompt, messages: [] });
          console.log("negotiation scripts", negotiationScripts);
          const parsedNegotiation = JSON.parse(negotiationScripts);

          const pushbackPrompt = salaryPushbackPrompt({
            resumeText: resume_content,
            resumeData: resume,
            location: location,
            salaryAnalysisData: parsedAnalysis,
            negotiationScripts: parsedNegotiation,
          });
          const pushbackScenarios = await getLLMResponse({ systemPrompt: pushbackPrompt, messages: [] });
          console.log("pushback scripts", pushbackScenarios);
          const parsedPushback = JSON.parse(pushbackScenarios);

          const counterPushbackPrompt = salaryCounterPushbackPrompt({
            resumeText: resume_content,
            resumeData: resume,
            location: location,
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
        await createOrUpdateSalaryAnalysis(req.user.id, finalResponse);
        return finalResponse;
      }
      return null;
    })(),

    // COS Analysis
    (async () => {
      if (!previousCOSAnalysis) return null;
      const marketPercentileData = previousSalaryAnalysis.analysis.market_percentiles;
      console.log("market percentile", marketPercentileData);
      const refinedPrevCOSAnalysis = previousCOSAnalysis.analysis;
      delete refinedPrevCOSAnalysis.detailed_pillar_analysis;

      const systemPrompt = updatedCosPrompt(
        currentSettings.resume_content,
        currentResume,
        currentCareerBlueprint,
        refinedPrevCOSAnalysis,
        resume_content,
        resume,
        currentCareerBlueprint,
        marketPercentileData
      );
      const analysisResult = await cosAnalysisWithTools(systemPrompt);
      const parsedCOSAnalysis = JSON.parse(analysisResult);

      // Generate detailed pillar analysis
      const pillarPrompt = detailedPillarAnalysisPrompt(resume_content, resume, currentCareerBlueprint, parsedCOSAnalysis, marketPercentileData);
      const pillarResult = await getLLMResponse({ systemPrompt: pillarPrompt, messages: [] });
      const parsedPillarAnalysis = JSON.parse(pillarResult);

      // Combine both results
      const combinedResult = {
        ...parsedCOSAnalysis,
        ...parsedPillarAnalysis,
      };

      await createOrUpdateCOSAnalysis(req.user.id, combinedResult);
      return combinedResult;
    })(),

    // Career Roadmap Analysis
    (async () => {
      if (!previousCareerRoadmap) return null;

      const systemPrompt = updatedRoadmapPrompt({
        previousRoadmap: previousCareerRoadmap,
        previousCvText: currentSettings.resume_content,
        previousCvData: currentResume,
        previousGoalInfo: currentCareerBlueprint.goals,
        previousCareerMomentumAndEngagement: currentCareerBlueprint.momentum,
        updatedCvText: resume_content,
        updatedCvData: resume,
        updatedGoalInfo: currentCareerBlueprint.goals,
        updatedCareerMomentumAndEngagement: currentCareerBlueprint.momentum,
      });

      const roadmapResult = await getLLMResponse({ systemPrompt, messages: [] });
      const parsedRoadmap = JSON.parse(roadmapResult);
      await createOrUpdateCareerRoadmap(req.user.id, parsedRoadmap);
      return parsedRoadmap;
    })(),

    // Resume Analysis
    (async () => {
      if (!previousResumeAnalysis) return null;

      const resumeAnalysisPromptText = updateResumeAnalysisPrompt({
        previousResumeAnalysis: previousResumeAnalysis.analysis,
        previousResumeText: currentSettings.resume_content,
        previousResumeData: currentResume,
        updatedResumeText: resume_content,
        updatedResumeData: resume,
      });
      const analysisResult = await getLLMResponse({ systemPrompt: resumeAnalysisPromptText, messages: [] });
      const parsedAnalysis = JSON.parse(analysisResult);
      await createOrUpdateResumeAnalysis(req.user.id, parsedAnalysis);
      return parsedAnalysis;
    })(),
  ]);
  console.log("resume", resumeAnalysisResult);
  res.status(200).json({
    success: true,
    message: "Resume data updated and new analyses generated successfully",
    data: {
      career_goals: careerGoalsResult.value ? premiumPlanCareerGoalsDto(careerGoalsResult.value) : null,
      salary_analysis: salaryAnalysisResult.value ? premiumPlanSalaryAnalysisDto(salaryAnalysisResult.value) : null,
      cos_analysis: cosAnalysisResult.value ? premiumPlanCOSAnalysisDto(cosAnalysisResult.value) : null,
      career_roadmap: careerRoadmapResult.value ? premiumPlanCareerRoadmapDto(careerRoadmapResult.value) : null,
      resume_analysis: resumeAnalysisResult.value ? premiumPlanResumeAnalysisDto(resumeAnalysisResult.value) : null,
    },
  });
});

export const updateWorkStyle = catchAsync(async (req, res, next) => {
  const work_style = req.body;

  // Get current settings first
  const currentSettings = await getUserSettings(req.user.id);
  if (!currentSettings || !currentSettings.career_blueprint) {
    return next(createError(404, "Career blueprint not found"));
  }

  // Parse current data
  const currentCareerBlueprint = JSON.parse(currentSettings.career_blueprint);
  const currentResume = JSON.parse(currentSettings.resume);

  // Create updated career blueprint with new work style (preserve original)
  const updatedCareerBlueprint = {
    ...currentCareerBlueprint,
    work_style: work_style,
  };

  // Save updated settings to database
  await updateUserSettings(req.user.id, {
    career_blueprint: JSON.stringify(updatedCareerBlueprint),
  });

  // Get previous COS analysis and update it
  const [previousCOSAnalysis, previousSalaryAnalysis] = await Promise.all([await getCOSAnalysis(req.user.id), await getSalaryAnalysis(req.user.id)]);

  if (previousCOSAnalysis) {
    const marketPercentileData = previousSalaryAnalysis.analysis.market_percentiles;
    console.log("market percentile", marketPercentileData);
    const refinedPrevCOSAnalysis = previousCOSAnalysis.analysis;
    delete refinedPrevCOSAnalysis.detailed_pillar_analysis;

    // Update COS analysis
    const cosSystemPrompt = updatedCosPrompt(
      currentSettings.resume_content,
      currentResume,
      currentCareerBlueprint,
      refinedPrevCOSAnalysis,
      currentSettings.resume_content,
      currentResume,
      updatedCareerBlueprint,
      marketPercentileData
    );
    const cosAnalysisResult = await cosAnalysisWithTools(cosSystemPrompt);
    const parsedCOSAnalysis = JSON.parse(cosAnalysisResult);

    // Generate detailed pillar analysis
    const pillarPrompt = detailedPillarAnalysisPrompt(
      currentSettings.resume_content,
      currentResume,
      updatedCareerBlueprint,
      parsedCOSAnalysis,
      marketPercentileData
    );
    const pillarResult = await getLLMResponse({ systemPrompt: pillarPrompt, messages: [] });
    const parsedPillarAnalysis = JSON.parse(pillarResult);

    // Combine both results
    const combinedCOSResult = {
      ...parsedCOSAnalysis,
      ...parsedPillarAnalysis,
    };

    await createOrUpdateCOSAnalysis(req.user.id, combinedCOSResult);

    res.status(200).json({
      success: true,
      message: "Work style updated and new cos generated successfully",
      data: {
        cos: premiumPlanCOSAnalysisDto(combinedCOSResult),
      },
    });
  } else {
    res.status(200).json({
      success: true,
      message: "Work style updated successfully",
    });
  }
});

export const updateOnboardingStep = catchAsync(async (req, res, next) => {
  const { step } = req.body;

  await updateUserOnboardingStep(req.user.id, step);

  res.status(200).json({
    success: true,
    message: "Onboarding step updated successfully",
  });
});
