import coachInsightsQueue from "./queues/coachInsights.queue.js";
console.log("Generating coach insights background job added in scheduler");
coachInsightsQueue.add(
  "generate-coach-insights",
  {}, // empty job data
  {
    repeat: {
      cron: "0 0 * * *", // ⏰ Every day at 00:00 (midnight)
    },
    jobId: "coach-insights", // unique id to avoid duplicates
    removeOnComplete: true,
    removeOnFail: {
      count: 3, // only keep last 3 failed attempts for debugging
    },
  }
);
