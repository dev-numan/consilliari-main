import { catchAsync } from "../utils/error.js";
import { createError } from "../utils/createError.js";
import { getUserSettings } from "../services/user.settings.service.js";
import { createOrUpdateResumeAnalysis, getResumeAnalysis, generatePDFFromMarkdown, updateResumeUrl } from "../services/resumeAnalysis.service.js";
import { resumeAnalysisPrompt } from "../llmPrompts/resumeAnalysisPrompt.js";
import { resumeOptimizationPrompt } from "../llmPrompts/resumeOptimizationPrompt.js";
import { resumeFormattingPrompt } from "../llmPrompts/resumeFormattingPrompt.js";
import { getLLMResponse } from "../lib/llmConfig.js";
import { freePlanResumeAnalysisDto, premiumPlanResumeAnalysisDto } from "../dtos/resumeAnalysis.dto.js";
import { isAllowResumeStrengthWeakness } from "../services/payment.service.js";
import { s3Uploader } from "../utils/s3Uploader.js";
import { cvHtmlTemplate } from "../utils/cvHtmlTemplate.js";
import { sendImprovedResumeCompletedEmail } from "../services/emailnotification.service.js";
export const generateResumeAnalysis = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const userSettings = await getUserSettings(userId);
  if (!userSettings.resume_content) {
    return next(createError(400, "No resume content found in user settings"));
  }
  const allow = await isAllowResumeStrengthWeakness(userId);
  const systemPrompt = resumeAnalysisPrompt(userSettings.resume_content, JSON.parse(userSettings.resume));
  const analysisResult = await getLLMResponse({ systemPrompt, messages: [] });
  const parsedAnalysis = JSON.parse(analysisResult);
  await createOrUpdateResumeAnalysis(userId, parsedAnalysis);

  res.status(201).json({
    success: true,
    message: "Resume Analysis generated successfully",
    data: allow ? premiumPlanResumeAnalysisDto(parsedAnalysis) : freePlanResumeAnalysisDto(parsedAnalysis),
  });
});

export const getResumeAnalysisData = catchAsync(async (req, res, next) => {
  const userId = req.user.id;

  // First try to get existing analysis from database
  const resumeAnalysis = await getResumeAnalysis(userId);
  const allow = await isAllowResumeStrengthWeakness(userId);
  if (resumeAnalysis) {
    return res.status(200).json({
      success: true,
      data: allow
        ? premiumPlanResumeAnalysisDto(resumeAnalysis.analysis, resumeAnalysis.updated_resume_url)
        : freePlanResumeAnalysisDto(resumeAnalysis.analysis),
    });
  }

  // If analysis not found, generate it
  const userSettings = await getUserSettings(userId);
  if (!userSettings.resume_content) {
    return next(createError(400, "No resume content found in user settings"));
  }

  const systemPrompt = resumeAnalysisPrompt(userSettings.resume_content, JSON.parse(userSettings.resume));
  const analysisResult = await getLLMResponse({ systemPrompt, messages: [] });
  const parsedAnalysis = JSON.parse(analysisResult);
  await createOrUpdateResumeAnalysis(userId, parsedAnalysis);

  res.status(200).json({
    success: true,
    data: allow ? premiumPlanResumeAnalysisDto(parsedAnalysis) : freePlanResumeAnalysisDto(parsedAnalysis),
  });
});

export const generateResumePDF = catchAsync(async (req, res, next) => {
  const userId = req.user.id;

  // Get user settings to retrieve resume content
  const userSettings = await getUserSettings(userId);
  if (!userSettings || !userSettings.resume_content) {
    return next(createError(400, "No resume content found in user settings"));
  }

  // Get resume analysis
  const resumeAnalysis = await getResumeAnalysis(userId);
  if (!resumeAnalysis) {
    return next(createError(400, "No resume analysis found. Please generate resume analysis first."));
  }

  if (resumeAnalysis?.updated_resume_url) {
    return next(createError(400, "Updated Resume already been generated"));
  }

  try {
    // Step 1: Use LLM to optimize and improve the resume content (returns plain text)
    console.log("Optimizing resume content...");
    const optimizationPrompt = resumeOptimizationPrompt(userSettings.resume_content, resumeAnalysis.analysis);
    const optimizedResumeText = await getLLMResponse({
      systemPrompt: optimizationPrompt,
      messages: [],
      model: "gpt-4o",
    });

    // Step 2: Use LLM to format the optimized resume text into JSON structure
    const formattingPrompt = resumeFormattingPrompt(optimizedResumeText);
    const jsonCV = await getLLMResponse({
      systemPrompt: formattingPrompt,
      messages: [],
      model: "gpt-4o",
    });

    // Generate HTML CV
    const html = cvHtmlTemplate(JSON.parse(jsonCV));
    const pdfBuffer = await generatePDFFromMarkdown(html);

    console.log("PDF generation completed successfully");

    // Create a mock file object for s3Uploader (similar to multer file object)
    const mockFile = {
      buffer: pdfBuffer,
      originalname: "resume.pdf",
      mimetype: "application/pdf",
      size: pdfBuffer.length,
    };

    // Upload PDF to AWS S3
    console.log("Uploading PDF to AWS S3...");
    const uploadResult = await s3Uploader(mockFile);

    if (!uploadResult.success) {
      return next(createError(500, "Failed to upload PDF to AWS S3"));
    }

    console.log("PDF uploaded to AWS S3 successfully:", uploadResult.url);

    // Update resume analysis record with the AWS URL
    await updateResumeUrl(userId, uploadResult.url);

    // Send notification email to user
    sendImprovedResumeCompletedEmail(req.user.id, req.user.email, req.user.full_name, uploadResult.url);

    // Return success response with AWS URL
    res.status(200).json({
      success: true,
      message: "Improved PDF CV generated successfully",
      data: {
        url: uploadResult.url,
      },
    });
  } catch (error) {
    console.error("Error generating improved PDF CV:", error);
    return next(createError(500, "Failed to generate improved PDF CV"));
  }
});
