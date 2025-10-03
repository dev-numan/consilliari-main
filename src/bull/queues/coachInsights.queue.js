import Queue from "bull";
import dotenv from "dotenv";

dotenv.config();

const coachInsightsQueue = new Queue("coachInsightsQueue", {
  redis: {
    host: process.env.REDIS_HOST,
    port: parseInt(process.env.REDIS_PORT, 10),
    password: process.env.REDIS_PASSWORD,
  },
});
coachInsightsQueue.client.on("connect", () => {
  console.log("Connected to Redis successfully.");
});

coachInsightsQueue.on("error", (err) => {
  console.error("Redis connection error:", err);
});

export default coachInsightsQueue;
