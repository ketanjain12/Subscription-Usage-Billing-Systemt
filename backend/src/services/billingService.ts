import { getActiveSubscriptionWithPlan, getCurrentMonthUsageTotal } from "./usageService";
import { round2 } from "../utils/money";

export async function getCurrentUsageResponse(userId: number) {
  const subscription = await getActiveSubscriptionWithPlan(userId);
  if (!subscription || !subscription.Plan) {
    return null;
  }

  const totalUsed = await getCurrentMonthUsageTotal(userId);
  const monthlyQuota = subscription.Plan.monthlyQuota;

  return {
    totalUsedUnits: totalUsed,
    remainingUnits: monthlyQuota - totalUsed,
    plan: {
      id: subscription.Plan.id,
      name: subscription.Plan.name,
      monthlyQuota: subscription.Plan.monthlyQuota,
      extraChargePerUnit: Number(subscription.Plan.extraChargePerUnit)
    }
  };
}

export async function getBillingSummaryResponse(userId: number) {
  const subscription = await getActiveSubscriptionWithPlan(userId);
  if (!subscription || !subscription.Plan) {
    return null;
  }

  const totalUsed = await getCurrentMonthUsageTotal(userId);
  const quota = subscription.Plan.monthlyQuota;
  const extraUnits = Math.max(0, totalUsed - quota);
  const rate = Number(subscription.Plan.extraChargePerUnit);
  const extraCharges = round2(extraUnits * rate);

  return {
    totalUsedUnits: totalUsed,
    planQuota: quota,
    extraUnits,
    extraCharges,
    plan: {
      id: subscription.Plan.id,
      name: subscription.Plan.name,
      monthlyQuota: subscription.Plan.monthlyQuota,
      extraChargePerUnit: rate
    }
  };
}
