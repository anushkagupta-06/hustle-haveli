import { Router } from "express";
import { history, heatmap, badges, stats } from "../controllers/contribution.controller";
import { authMiddleware } from "../middleware/auth";
import { score } from "../controllers/contribution.controller";
import { AuthRequest } from "../types/auth"; // Add this import
import mongoose from "mongoose";
import { Submission } from "../models/MentorSystem";

const router = Router();

router.get("/history", authMiddleware   , history);
router.get("/heatmap", authMiddleware, heatmap);
router.get("/badges", authMiddleware, badges);
router.get("/score", authMiddleware, score);
router.get("/stats", authMiddleware, stats);
export default router;

router.get("/heatmap", async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = new mongoose.Types.ObjectId(req.user.id);
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

    // ✅ Query SUBMITTED tasks, not pending or rejected
    const submissions = await Submission.find({
      studentId: userId,
      status: "APPROVED",  // Only count approved
      submittedAt: { $gte: weekAgo, $lte: today },
    }).lean();

    const heatmapData: Record<string, number> = {};

    // Initialize last 7 days
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      heatmapData[dateStr] = 0;
    }

    // Count submissions per day
    submissions.forEach((sub) => {
      if (sub.submittedAt) {
        const dateStr = sub.submittedAt.toISOString().split("T")[0];
        heatmapData[dateStr] = (heatmapData[dateStr] || 0) + 1;
      }
    });

    console.log("📊 Heatmap data:", heatmapData);

    res.json({
      heatmap: heatmapData,
      totalSubmissions: submissions.length,
    });
  } catch (error) {
    console.error("Heatmap error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});
