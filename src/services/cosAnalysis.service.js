import prisma from "../lib/prisma.js";
import puppeteer from "puppeteer";

export const createOrUpdateCOSAnalysis = async (userId, analysis) => {
  const cosAnalysis = await prisma.cOSAnalysis.upsert({
    where: { user_id: userId },
    update: {
      analysis: analysis,
    },
    create: {
      user_id: userId,
      analysis: analysis,
    },
  });

  return cosAnalysis;
};

export const updateCOSUrl = async (userId, cosUrl) => {
  const cosAnalysis = await prisma.cOSAnalysis.update({
    where: { user_id: userId },
    data: {
      cos_pdf_url: cosUrl,
    },
  });

  return cosAnalysis;
};

export const getCOSAnalysis = async (userId) => {
  const cosAnalysis = await prisma.cOSAnalysis.findUnique({
    where: { user_id: userId },
  });

  return cosAnalysis;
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
