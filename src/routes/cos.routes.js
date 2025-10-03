import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { generateCOS, getCOSAnalysisData, generateCOSPDF } from "../controllers/cos.controller.js";

const router = express.Router();

router.post("/generate", protect, generateCOS);

router.get("/latest", protect, getCOSAnalysisData);

router.post("/generate-pdf", protect, generateCOSPDF);

export default router;
