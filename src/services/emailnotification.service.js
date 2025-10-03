import userNotificationQueue from "../bull/queues/userNotification.queue.js";
import prisma from "../lib/prisma.js";
import { getCareerRoadmap } from "./careerRoadmap.service.js";
import { getSalaryAnalysis } from "./salaryAnalysis.service.js";
export const scheduleOnboardingEmailSequence = async (userId, email, name) => {
  try {
    // Schedule welcome email (immediate)
    await userNotificationQueue.add(
      "user-notification",
      {
        userId,
        email,
        type: "welcome",
        data: { name },
      },
      {
        jobId: `welcome-${userId}`,
        removeOnComplete: true,
        removeOnFail: true,
      }
    );

    // Schedule 2-hour abandonment email
    await userNotificationQueue.add(
      "user-notification",
      {
        userId,
        email,
        type: "2hour-onboarding-abandonment",
        data: { name },
      },
      {
        jobId: `2hour-onboarding-abandonment-${userId}`,
        delay: 2 * 60 * 60 * 1000, // 2 hours in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );

    // Schedule 24-hour abandonment email
    await userNotificationQueue.add(
      "user-notification",
      {
        userId,
        email,
        type: "24hour-onboarding-abandonment",
        data: { name },
      },
      {
        jobId: `24hour-onboarding-abandonment-${userId}`,
        delay: 24 * 60 * 60 * 1000, // 24 hours in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );

    // Schedule 48-hour abandonment email
    await userNotificationQueue.add(
      "user-notification",
      {
        userId,
        email,
        type: "48hour-onboarding-abandonment",
        data: { name },
      },
      {
        jobId: `48hour-onboarding-abandonment-${userId}`,
        delay: 48 * 60 * 60 * 1000, // 48 hours in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );

    // Schedule 72-hour abandonment email
    await userNotificationQueue.add(
      "user-notification",
      {
        userId,
        email,
        type: "72hour-onboarding-abandonment",
        data: { name },
      },
      {
        jobId: `72hour-onboarding-abandonment-${userId}`,
        delay: 72 * 60 * 60 * 1000, // 72 hours in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );

    console.log(`✅ Scheduled complete onboarding email sequence for user ${userId}`);
  } catch (error) {
    console.error(`❌ Error scheduling email sequence for user ${userId}:`, error);
  }
};

export const cancelOnboardingAbandonmentEmails = async (userId) => {
  try {
    const emailTypes = ["2hour-onboarding-abandonment", "24hour-onboarding-abandonment", "48hour-onboarding-abandonment", "72hour-onboarding-abandonment"];

    for (const emailType of emailTypes) {
      const jobId = `${emailType}-${userId}`;
      try {
        const job = await userNotificationQueue.getJob(jobId);
        if (job && job.opts.delay > Date.now() - job.timestamp) {
          await job.remove();
          console.log(`✅ Cancelled ${emailType} email for user ${userId}`);
        }
      } catch (jobError) {
        // Job might not exist or already completed - this is fine
        console.log(`Job ${jobId} not found or already processed`);
      }
    }
  } catch (error) {
    console.error(`❌ Error cancelling abandonment emails for user ${userId}:`, error);
  }
};

export const schedule7dLoginCoachUnusedEmail = async (userId, userEmail, name) => {
  try {
    await userNotificationQueue.add(
      "user-notification",
      {
        userId: userId,
        email: userEmail,
        type: "7d-login-coach-unused",
        data: { name },
      },
      {
        jobId: `7d-login-coach-unused-${userId}`,
        delay: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );
    console.log(`✅ Scheduled 7-day login coach unused email for user ${userId}`);
  } catch (error) {
    console.error(`❌ Error scheduling 7-day login coach unused email for user ${userId}:`, error);
  }
};

export const sendPlatformTourEmail = async (userId, userEmail, name) => {
  try {
    await userNotificationQueue.add(
      "user-notification",
      {
        userId,
        email: userEmail,
        type: "platform-tour",
        data: { name },
      },
      {
        jobId: `platform-tour-${userId}`,
        removeOnComplete: true,
        removeOnFail: true,
      }
    );
    console.log(`✅ Scheduled platform tour email for user ${userId}`);
  } catch (error) {
    console.error(`❌ Error scheduling platform tour email for user ${userId}:`, error);
  }
};

export const schedule14dSalaryTabUnusedEmail = async (userId, userEmail, name) => {
  try {
    await userNotificationQueue.add(
      "user-notification",
      {
        userId: userId,
        email: userEmail,
        type: "14day-login-salary-tab-unused",
        data: { name },
      },
      {
        jobId: `14day-login-salary-tab-unused-${userId}`,
        delay: 14 * 24 * 60 * 60 * 1000, // 14 days in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );
    console.log(`✅ Scheduled 14-day salary tab unused email for user ${userId}`);
  } catch (error) {
    console.error(`❌ Error scheduling 14-day salary tab unused email for user ${userId}:`, error);
  }
};

export const schedule14dCareerGoalsTabUnusedEmail = async (userId, userEmail, name) => {
  try {
    await userNotificationQueue.add(
      "user-notification",
      {
        userId: userId,
        email: userEmail,
        type: "14day-login-career-goals-tab-unused",
        data: { name },
      },
      {
        jobId: `14day-login-career-goals-tab-unused-${userId}`,
        delay: 14 * 24 * 60 * 60 * 1000, // 14 days in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );
    console.log(`✅ Scheduled 14-day career goals tab unused email for user ${userId}`);
  } catch (error) {
    console.error(`❌ Error scheduling 14-day career goals tab unused email for user ${userId}:`, error);
  }
};

export const schedule14dCareerRoadmapTabUnusedEmail = async (userId, userEmail, name) => {
  try {
    await userNotificationQueue.add(
      "user-notification",
      {
        userId: userId,
        email: userEmail,
        type: "14day-login-career-roadmap-tab-unused",
        data: { name },
      },
      {
        jobId: `14day-login-career-roadmap-tab-unused-${userId}`,
        delay: 14 * 24 * 60 * 60 * 1000, // 14 days in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );
    console.log(`✅ Scheduled 14-day career roadmap tab unused email for user ${userId}`);
  } catch (error) {
    console.error(`❌ Error scheduling 14-day career roadmap tab unused email for user ${userId}:`, error);
  }
};

export const reschedule3dInactivityEmail = async (userId, userEmail, name) => {
  try {
    // First remove existing 3-day inactivity job
    const existingJobId = `3d-no-login-${userId}`;
    try {
      const existingJob = await userNotificationQueue.getJob(existingJobId);
      if (existingJob) {
        await existingJob.remove();
      }
    } catch (jobError) {
      // Job might not exist
      console.log(`Job ${existingJobId} not found or already processed`);
    }

    // Schedule new 3-day inactivity email
    await userNotificationQueue.add(
      "user-notification",
      {
        userId: userId,
        email: userEmail,
        type: "3d-no-login",
        data: { name },
      },
      {
        jobId: `3d-no-login-${userId}`,
        delay: 3 * 24 * 60 * 60 * 1000, // 3 days in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );
  } catch (error) {
    console.error(`❌ Error rescheduling 3-day inactivity email for user ${userId}:`, error);
  }
};

export const reschedule7dInactivityEmail = async (userId, userEmail, name) => {
  try {
    // First remove existing 7-day inactivity job
    const existingJobId = `7d-no-login-${userId}`;
    try {
      const existingJob = await userNotificationQueue.getJob(existingJobId);
      if (existingJob) {
        await existingJob.remove();
      }
    } catch (jobError) {
      // Job might not exist
      console.log(`Job ${existingJobId} not found or already processed`);
    }

    // Schedule new 7-day inactivity email
    await userNotificationQueue.add(
      "user-notification",
      {
        userId: userId,
        email: userEmail,
        type: "7d-no-login",
        data: { name },
      },
      {
        jobId: `7d-no-login-${userId}`,
        delay: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );
  } catch (error) {
    console.error(`❌ Error rescheduling 7-day inactivity email for user ${userId}:`, error);
  }
};

export const reschedule14dInactivityEmail = async (userId, userEmail, name) => {
  try {
    // First, try to remove existing 14-day inactivity job
    const existingJobId = `14d-no-login-${userId}`;
    try {
      const existingJob = await userNotificationQueue.getJob(existingJobId);
      if (existingJob) {
        await existingJob.remove();
      }
    } catch (jobError) {
      // Job might not exist
      console.log(`Job ${existingJobId} not found or already processed`);
    }

    // Schedule new 14-day inactivity email
    await userNotificationQueue.add(
      "user-notification",
      {
        userId: userId,
        email: userEmail,
        type: "14d-no-login",
        data: { name },
      },
      {
        jobId: `14d-no-login-${userId}`,
        delay: 14 * 24 * 60 * 60 * 1000, // 14 days in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );
  } catch (error) {
    console.error(`❌ Error rescheduling 14-day inactivity email for user ${userId}:`, error);
  }
};

export const reschedule21dInactivityEmail = async (userId, userEmail, name) => {
  try {
    // First, try to remove existing 21-day inactivity job
    const existingJobId = `21d-no-login-${userId}`;
    try {
      const existingJob = await userNotificationQueue.getJob(existingJobId);
      if (existingJob) {
        await existingJob.remove();
      }
    } catch (jobError) {
      // Job might not exist
      console.log(`Job ${existingJobId} not found or already processed`);
    }

    // Schedule new 21-day inactivity email
    await userNotificationQueue.add(
      "user-notification",
      {
        userId: userId,
        email: userEmail,
        type: "21d-no-login",
        data: { name },
      },
      {
        jobId: `21d-no-login-${userId}`,
        delay: 21 * 24 * 60 * 60 * 1000, // 21 days in milliseconds
        removeOnComplete: true,
        removeOnFail: true,
      }
    );
  } catch (error) {
    console.error(`❌ Error rescheduling 21-day inactivity email for user ${userId}:`, error);
  }
};

export const updateUserSalaryTabAccessed = async (userId) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { salary_tab_last_accessed: new Date() },
  });
  return user;
};

export const updateUserGoalsTabAccessed = async (userId) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { career_goals_tab_last_accessed: new Date() },
  });
  return user;
};

export const updateUserRoadmapTabAccessed = async (userId) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { career_roadmap_tab_last_accessed: new Date() },
  });
  return user;
};

export const getCareerDataForEmailNotification = async (userId) => {
  try {
    const roadmapData = await getCareerRoadmap(userId);
    const roadmap = roadmapData.career_roadmap;
    const currentStep = roadmap.find((step) => step.type === "current");
    const nextSteps = roadmap.filter((step) => step.type === "next");
    const targetStep = nextSteps.length > 0 ? nextSteps[0] : null;

    let careerData = {
      currentRole: "your current role",
      targetRole: "your target role",
      isAtCareerPeak: false,
    };

    if (currentStep && targetStep) {
      careerData = {
        currentRole: currentStep.role,
        targetRole: targetStep.role,
        isAtCareerPeak: false,
      };
    } else if (currentStep) {
      // User has reached career peak - no next roles available
      careerData = {
        currentRole: currentStep.role,
        targetRole: currentStep.role,
        isAtCareerPeak: true,
      };
    }

    return careerData;
  } catch (error) {
    throw error;
  }
};

export const getSalaryDataForEmailNotification = async (userId) => {
  try {
    let salaryData = { underpaidAmount: "0", isUnderpaid: true, overpaidAmount: "0" };

    const salaryAnalysis = await getSalaryAnalysis(userId);
    const analysis = salaryAnalysis.analysis;

    // Calculate total user compensation
    const userSalary = analysis.user_data?.annual_salary || 0;
    const userBonus = analysis.user_data?.annual_bonus || 0;
    const userEquity = analysis.user_data?.annual_equity || 0;
    const userTotal = userSalary + userBonus + userEquity;

    // Calculate total market median compensation
    const marketSalary = analysis.market_percentiles?.annual_salary?.median || 0;
    const marketBonus = analysis.compensation_comparison?.annual_bonus?.market_median || 0;
    const marketEquity = analysis.compensation_comparison?.annual_equity?.market_median || 0;
    const marketTotal = marketSalary + marketBonus + marketEquity;

    // Calculate the difference
    const difference = marketTotal - userTotal;

    if (difference > 0) {
      // User is underpaid
      salaryData = {
        underpaidAmount: Math.abs(difference).toLocaleString(),
        isUnderpaid: true,
        overpaidAmount: "0",
      };
    } else {
      // User is overpaid
      salaryData = {
        underpaidAmount: "0",
        isUnderpaid: false,
        overpaidAmount: Math.abs(difference).toLocaleString(),
      };
    }
    return salaryData;
  } catch (error) {
    throw error;
  }
};

export const sendImprovedResumeCompletedEmail = async (userId, userEmail, name, resumeUrl) => {
  try {
    await userNotificationQueue.add(
      "user-notification",
      {
        userId,
        email: userEmail,
        type: "improved-resume-completed",
        data: { name, resumeUrl },
      },
      {
        jobId: `improved-resume-completed-${userId}-${Date.now()}`,
        removeOnComplete: true,
        removeOnFail: true,
      }
    );
    console.log(`✅ Scheduled improved resume completed email for user ${userId}`);
  } catch (error) {
    console.error(`❌ Error scheduling improved resume completed email for user ${userId}:`, error);
  }
};

export const getAllOnboardedUsers = async () => {
  try {
    const users = await prisma.user.findMany({
      where: {
        is_onboarding_completed: true,
      },
      select: {
        id: true,
        email: true,
        full_name: true,
      },
    });
    return users;
  } catch (error) {
    throw error;
  }
};
