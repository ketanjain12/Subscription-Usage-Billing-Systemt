import { Router } from "express";
import { postUsage } from "../controllers/usageController";
import { asyncHandler } from "../middleware/asyncHandler";

const router = Router();

router.post("/usage", asyncHandler(postUsage));

export default router;
