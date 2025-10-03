import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { generateSalaryAnalysis, getSalaryAnalysisData } from "../controllers/salaryAnalysis.controller.js";

const router = express.Router();

router.post("/generate", protect, generateSalaryAnalysis);
router.get("/latest", protect, getSalaryAnalysisData);

export default router;
