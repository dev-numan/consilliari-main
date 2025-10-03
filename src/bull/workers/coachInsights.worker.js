import coachInsightsQueue from "../queues/coachInsights.queue.js";
import { generateCoachInsightsJob } from "../jobs/coachInsights.job.js";
import "../scheduler.js";
coachInsightsQueue.process("generate-coach-insights", async () => {
  console.log("Running job: generate-coach-insights");
  await generateCoachInsightsJob();
});
