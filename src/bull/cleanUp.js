import coachInsightsQueue from "./queues/coachInsights.queue.js";

const cleanAllJobs = async () => {
  try {
    console.log("Removing all background jobs");
    await coachInsightsQueue.obliterate({ force: true });
    const repeatableJobs = await coachInsightsQueue.getRepeatableJobs();

    console.log("Jobs in queue after cleaning:");
    for (const job of repeatableJobs) {
      console.log({
        name: job.name,
        cron: job.cron,
        next: new Date(job.next),
        key: job.key,
      });
    }
  } catch (error) {
    console.log("backgrond job cleanup error", error);
  }
};
cleanAllJobs();
