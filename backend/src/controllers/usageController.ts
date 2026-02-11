import { Request, Response } from "express";
import { recordUsage } from "../services/usageService";

export async function postUsage(req: Request, res: Response) {
  const userId = Number(req.body?.userId);
  const action = String(req.body?.action ?? "");
  const usedUnits = Number(req.body?.usedUnits);

  if (!Number.isFinite(userId) || userId <= 0) {
    return res.status(400).json({ message: "Invalid userId" });
  }
  if (!action) {
    return res.status(400).json({ message: "Invalid action" });
  }
  if (!Number.isFinite(usedUnits) || usedUnits <= 0) {
    return res.status(400).json({ message: "Invalid usedUnits" });
  }

  const usage = await recordUsage({ userId, action, usedUnits });
  return res.status(201).json({
    id: usage.id,
    userId: usage.userId,
    action: usage.action,
    usedUnits: usage.usedUnits,
    createdAt: usage.createdAt
  });
}
