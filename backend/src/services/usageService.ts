import { Op } from "sequelize";
import { Plan, Subscription, UsageRecord } from "../models";
import { getMonthRange } from "../utils/date";

export async function getActiveSubscriptionWithPlan(userId: number) {
  const subscription = await Subscription.findOne({
    where: { userId, isActive: true },
    include: [{ model: Plan }],
    order: [["startDate", "DESC"]]
  });

  return subscription;
}

export async function getCurrentMonthUsageTotal(userId: number, now = new Date()) {
  const { start, next } = getMonthRange(now);
  const total = await UsageRecord.sum("usedUnits", {
    where: {
      userId,
      createdAt: { [Op.gte]: start, [Op.lt]: next }
    }
  });

  return Number(total ?? 0);
}

export async function recordUsage(input: { userId: number; action: string; usedUnits: number }) {
  const usage = await UsageRecord.create({
    userId: input.userId,
    action: input.action,
    usedUnits: input.usedUnits
  });

  return usage;
}
