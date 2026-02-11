import { Request, Response } from "express";
import { getBillingSummaryResponse, getCurrentUsageResponse } from "../services/billingService";

export async function getCurrentUsage(req: Request, res: Response) {
  const userId = Number(req.params.id);
  if (!Number.isFinite(userId) || userId <= 0) {
    return res.status(400).json({ message: "Invalid user id" });
  }

  const data = await getCurrentUsageResponse(userId);
  if (!data) {
    return res.status(404).json({ message: "Active subscription not found" });
  }

  return res.json(data);
}

export async function getBillingSummary(req: Request, res: Response) {
  const userId = Number(req.params.id);
  if (!Number.isFinite(userId) || userId <= 0) {
    return res.status(400).json({ message: "Invalid user id" });
  }

  const data = await getBillingSummaryResponse(userId);
  if (!data) {
    return res.status(404).json({ message: "Active subscription not found" });
  }

  return res.json(data);
}
