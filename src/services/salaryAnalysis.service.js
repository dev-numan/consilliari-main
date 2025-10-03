import prisma from "../lib/prisma.js";

export const createOrUpdateSalaryAnalysis = async (userId, analysis) => {
  const salaryAnalysis = await prisma.salaryAnalysis.upsert({
    where: { user_id: userId },
    update: { analysis },
    create: { user_id: userId, analysis },
  });
  return salaryAnalysis;
};

export const getSalaryAnalysis = async (userId) => {
  return await prisma.salaryAnalysis.findUnique({
    where: { user_id: userId },
  });
}; 