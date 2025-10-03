import prisma from "../lib/prisma.js";

export const createOrUpdateCareerRoadmap = async (userId, roadmap) => {
  const existing = await prisma.careerRoadmap.findUnique({
    where: { user_id: userId },
  });
  if (existing) {
    return prisma.careerRoadmap.update({
      where: { user_id: userId },
      data: { career_roadmap: roadmap },
    });
  } else {
    return prisma.careerRoadmap.create({
      data: { user_id: userId, career_roadmap: roadmap },
    });
  }
};

export const getCareerRoadmap = async (userId) => {
  const roadmap = await prisma.careerRoadmap.findUnique({
    where: { user_id: userId },
  });
  return roadmap ? roadmap.career_roadmap : null;
};
