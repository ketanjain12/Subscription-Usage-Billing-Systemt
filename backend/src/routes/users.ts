import { Router } from "express";
import { getBillingSummary, getCurrentUsage } from "../controllers/userController";
import { asyncHandler } from "../middleware/asyncHandler";

const router = Router();

router.get("/users/:id/current-usage", asyncHandler(getCurrentUsage));
router.get("/users/:id/billing-summary", asyncHandler(getBillingSummary));

export default router;
