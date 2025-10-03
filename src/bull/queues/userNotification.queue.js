import Queue from "bull";
import dotenv from "dotenv";

dotenv.config();

const userNotificationQueue = new Queue("userNotificationQueue", {
  redis: {
    host: process.env.REDIS_HOST,
    port: parseInt(process.env.REDIS_PORT, 10),
    password: process.env.REDIS_PASSWORD,
  },
});

userNotificationQueue.client.on("connect", () => {
  console.log("User Notification Queue connected to Redis successfully.");
});

userNotificationQueue.on("error", (err) => {
  console.error("User Notification Queue Redis connection error:", err);
});

export default userNotificationQueue;
