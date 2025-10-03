import userNotificationQueue from "./queues/userNotification.queue.js";

const cleanAllJobs = async () => {
  try {
    console.log("Removing all background jobs of notification queue");

    await userNotificationQueue.obliterate({ force: true });
    const repeatableJobs = await userNotificationQueue.getRepeatableJobs();

    console.log("Jobs in queue after cleaning:");
    for (const job of repeatableJobs) {
      console.log({
        name: job.name,
        id: job.id,
        next: new Date(job.next),
        key: job.key,
      });
    }
  } catch (error) {
    console.log("backgrond job cleanup error", error);
  }
};
cleanAllJobs();
