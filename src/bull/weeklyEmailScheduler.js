import userNotificationQueue from "./queues/userNotification.queue.js";

console.log("📅 Scheduling weekly career emails");

// // Schedule weekly career reflection email job (Sunday)
// userNotificationQueue.add(
//   "weekly-career-reflection",
//   {}, // empty job data
//   {
//     repeat: {
//       cron: "0 20 * * 0", // Every Sunday at 8:00 PM
//     },
//     jobId: "weekly-career-reflection", // unique id to avoid duplicates
//     removeOnComplete: true,
//     removeOnFail: {
//       count: 3, // only keep last 3 failed attempts for debugging
//     },
//   }
// );

// Schedule weekly career kickoff email job (Monday)
userNotificationQueue.add(
  "weekly-career-kickoff",
  {}, // empty job data
  {
    repeat: {
      cron: "0 8 * * 1", //Every Monday at 8:00 AM
    },
    jobId: "weekly-career-kickoff", // unique id to avoid duplicates
    removeOnComplete: true,
    removeOnFail: {
      count: 3, // only keep last 3 failed attempts for debugging
    },
  }
);

// Schedule weekly mid-week check-in email job (Wednesday)
userNotificationQueue.add(
  "weekly-midweek-checkin",
  {}, // empty job data
  {
    repeat: {
      cron: "0 20 * * 3", // Every Wednesday at 8:00 PM
    },
    jobId: "weekly-midweek-checkin", // unique id to avoid duplicates
    removeOnComplete: true,
    removeOnFail: {
      count: 3, // only keep last 3 failed attempts for debugging
    },
  }
);

console.log("✅ Weekly career email schedulers initialized");
console.log("📅 Reflection emails: Every Sunday at 8:00 PM");
console.log("📅 Kickoff emails: Every Monday at 8:00 AM");
console.log("📅 Mid-week check-in emails: Every Wednesday at 8:00 PM");
