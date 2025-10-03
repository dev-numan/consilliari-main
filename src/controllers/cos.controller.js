import { catchAsync } from "../utils/error.js";
import { createError } from "../utils/createError.js";
import { getUserSettings } from "../services/user.settings.service.js";
import { createOrUpdateCOSAnalysis, getCOSAnalysis, updateCOSUrl, generatePDFFromMarkdown } from "../services/cosAnalysis.service.js";
import { getSalaryAnalysis } from "../services/salaryAnalysis.service.js";
import { cosPrompt, detailedPillarAnalysisPrompt } from "../llmPrompts/cosPrompt.js";
import { getLLMResponse } from "../lib/llmConfig.js";
import { cosAnalysisWithTools } from "../lib/cosLangchainSetup.js";
import { freePlanCOSAnalysisDto, premiumPlanCOSAnalysisDto } from "../dtos/cosAnalysis.dto.js";
import { isAllowCOS } from "../services/payment.service.js";
import { s3Uploader } from "../utils/s3Uploader.js";
import { cosHtmlTemplate } from "../utils/cosHtmlTemplate.js";

export const generateCOS = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const userSettings = await getUserSettings(userId);
  if (!userSettings.resume_content || !userSettings.resume || !userSettings.career_blueprint) {
    return next(createError(400, "Required data not found in user settings"));
  }

  const resumeData = JSON.parse(userSettings.resume);
  const careerBlueprintData = JSON.parse(userSettings.career_blueprint);

  // Get salary analysis to extract percentile data
  const salaryAnalysis = await getSalaryAnalysis(userId);
  const marketPercentileData = salaryAnalysis?.analysis?.market_percentiles;
  console.log("percentile data", marketPercentileData);

  // Generate COS analysis
  const systemPrompt = cosPrompt(userSettings.resume_content, resumeData, careerBlueprintData, marketPercentileData);
  const analysisResult = await cosAnalysisWithTools(systemPrompt);
  const parsedCOSAnalysis = JSON.parse(analysisResult);

  // Generate detailed pillar analysis
  const pillarPrompt = detailedPillarAnalysisPrompt(userSettings.resume_content, resumeData, careerBlueprintData, parsedCOSAnalysis, marketPercentileData);
  const pillarResult = await getLLMResponse({ systemPrompt: pillarPrompt, messages: [] });
  const parsedPillarAnalysis = JSON.parse(pillarResult);

  // Combine both results
  const combinedResult = {
    ...parsedCOSAnalysis,
    ...parsedPillarAnalysis,
  };

  await createOrUpdateCOSAnalysis(userId, combinedResult);

  res.status(201).json({
    success: true,
    message: "COS generated successfully",
  });
});

export const getCOSAnalysisData = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const allow = await isAllowCOS(userId);
  // First try to get existing analysis from database
  const cosAnalysis = await getCOSAnalysis(userId);
  if (cosAnalysis) {
    return res.status(200).json({
      success: true,
      data: allow
        ? premiumPlanCOSAnalysisDto(cosAnalysis.analysis, cosAnalysis.cos_pdf_url)
        : freePlanCOSAnalysisDto(cosAnalysis.analysis, cosAnalysis.cos_pdf_url),
    });
  }

  // If analysis not found, generate it
  const userSettings = await getUserSettings(userId);
  if (!userSettings.resume_content || !userSettings.resume || !userSettings.career_blueprint) {
    return next(createError(400, "Required data not found in user settings"));
  }

  const resumeData = JSON.parse(userSettings.resume);
  const careerBlueprintData = JSON.parse(userSettings.career_blueprint);

  // Get salary analysis to extract percentile data
  const salaryAnalysis = await getSalaryAnalysis(userId);
  const marketPercentileData = salaryAnalysis?.analysis?.market_percentiles;
  console.log("percentile data", marketPercentileData);

  // Generate COS analysis
  const systemPrompt = cosPrompt(userSettings.resume_content, resumeData, careerBlueprintData, marketPercentileData);
  const analysisResult = await cosAnalysisWithTools(systemPrompt);
  const parsedCOSAnalysis = JSON.parse(analysisResult);

  // Generate detailed pillar analysis
  const pillarPrompt = detailedPillarAnalysisPrompt(userSettings.resume_content, resumeData, careerBlueprintData, parsedCOSAnalysis, marketPercentileData);
  const pillarResult = await getLLMResponse({ systemPrompt: pillarPrompt, messages: [] });
  const parsedPillarAnalysis = JSON.parse(pillarResult);

  // Combine both results
  const combinedResult = {
    ...parsedCOSAnalysis,
    ...parsedPillarAnalysis,
  };

  await createOrUpdateCOSAnalysis(userId, combinedResult);

  res.status(200).json({
    success: true,
    data: allow ? premiumPlanCOSAnalysisDto(combinedResult) : freePlanCOSAnalysisDto(combinedResult),
  });
});

export const generateCOSPDF = catchAsync(async (req, res, next) => {
  const userId = req.user.id;

  // Get COS analysis
  const cosAnalysis = await getCOSAnalysis(userId);
  if (!cosAnalysis) {
    return next(createError(400, "No COS analysis found. Please generate COS analysis first."));
  }

  if (cosAnalysis?.cos_pdf_url) {
    return next(createError(400, "COS PDF has already been generated"));
  }

  console.log("Generating COS PDF from analysis data...");

  const html = cosHtmlTemplate(cosAnalysis.analysis);
  const pdfBuffer = await generatePDFFromMarkdown(html);

  console.log("PDF generation completed successfully");

  // Create a mock file object for s3Uploader (similar to multer file object)
  const mockFile = {
    buffer: pdfBuffer,
    originalname: "cos-report.pdf",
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

  // Update COS analysis record with the AWS URL
  await updateCOSUrl(userId, uploadResult.url);

  // Return success response with AWS URL
  res.status(200).json({
    success: true,
    message: "COS PDF report generated successfully",
    data: {
      url: uploadResult.url,
    },
  });
});
