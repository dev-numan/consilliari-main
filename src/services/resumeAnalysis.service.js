import prisma from "../lib/prisma.js";
import puppeteer from "puppeteer";

export const createOrUpdateResumeAnalysis = async (userId, analysis) => {
  const resumeAnalysis = await prisma.resumeAnalysis.upsert({
    where: { user_id: userId },
    update: {
      analysis: analysis,
      updated_resume_url: null,
    },
    create: {
      user_id: userId,
      analysis: analysis,
      updated_resume_url: null,
    },
  });

  return resumeAnalysis;
};

export const updateResumeUrl = async (userId, resumeUrl) => {
  const resumeAnalysis = await prisma.resumeAnalysis.update({
    where: { user_id: userId },
    data: {
      updated_resume_url: resumeUrl,
    },
  });

  return resumeAnalysis;
};

export const getResumeAnalysis = async (userId) => {
  const resumeAnalysis = await prisma.resumeAnalysis.findUnique({
    where: { user_id: userId },
  });

  return resumeAnalysis;
};

export const generatePDFFromMarkdown = async (fullHtml) => {
  // Launch puppeteer and generate PDF
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(fullHtml, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: {
        top: "15mm",
        bottom: "15mm",
        left: "15mm",
        right: "15mm",
      },
    });

    return pdfBuffer;
  } finally {
    await browser.close();
  }
};
