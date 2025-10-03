import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { initiateSocketServer } from "../socket/initiateSocketServer.js";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import onboardingRoutes from "./routes/onboarding.routes.js";
import resumeAnalysisRoutes from "./routes/resumeAnalysis.routes.js";
import careerGoalsRoutes from "./routes/careerGoals.routes.js";
import careerRoadmapRoutes from "./routes/careerRoadmap.routes.js";
import salaryAnalysisRoutes from "./routes/salaryAnalysis.routes.js";
import cosRoutes from "./routes/cos.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import chatbotRoutes from "./routes/chatbot.routes.js";
import notificationRoutes from "./routes/notifications.routes.js";
import coachInsightsRoutes from "./routes/coachInsights.routes.js";
import emailNotificationRoutes from "./routes/emailNotification.routes.js";
import { errorHandler } from "./utils/error.js";
import cookieParser from "cookie-parser";
import { stripeWebhook } from "./controllers/stripe.webhook.controller.js";

const app = express();
const httpServer = createServer(app);
initiateSocketServer(httpServer);

app.post("/webhook", express.raw({ type: "application/json" }), stripeWebhook);

app.use(helmet());
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/onboarding", onboardingRoutes);
app.use("/api/resume-analysis", resumeAnalysisRoutes);
app.use("/api/career-goals", careerGoalsRoutes);
app.use("/api/career-roadmap", careerRoadmapRoutes);
app.use("/api/salary-analysis", salaryAnalysisRoutes);
app.use("/api/cos", cosRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/notification", notificationRoutes);
app.use("/api/coach-insights", coachInsightsRoutes);
app.use("/api/email-notification", emailNotificationRoutes);

app.use(errorHandler);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Consiliari Backend is running!",
  });
});

const PORT = process.env.PORT || 9000;
httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
