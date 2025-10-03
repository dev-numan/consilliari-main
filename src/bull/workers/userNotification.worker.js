import userNotificationQueue from "../queues/userNotification.queue.js";
import { userNotificationJob } from "../jobs/userNotification.job.js";
import { weeklyCareerReflectionJob } from "../jobs/weeklyCareerReflection.job.js";
import { weeklyCareerKickoffJob } from "../jobs/weeklyCareerKickoff.job.js";
import { weeklyMidWeekCheckInJob } from "../jobs/weeklyMidWeekCheckIn.job.js";
import "../weeklyEmailScheduler.js";

userNotificationQueue.process("user-notification", async (job) => {
  console.log("Running job: user-notification");
  await userNotificationJob(job);
});

userNotificationQueue.process("weekly-career-reflection", async (job) => {
  console.log("Running job: weekly-career-reflection");
  await weeklyCareerReflectionJob();
});

userNotificationQueue.process("weekly-career-kickoff", async (job) => {
  console.log("Running job: weekly-career-kickoff");
  await weeklyCareerKickoffJob();
});

userNotificationQueue.process("weekly-midweek-checkin", async (job) => {
  console.log("Running job: weekly-midweek-checkin");
  await weeklyMidWeekCheckInJob();
});
