import { User } from "./User";
import { Plan } from "./Plan";
import { Subscription } from "./Subscription";
import { UsageRecord } from "./UsageRecord";

User.hasMany(Subscription, { foreignKey: "userId" });
Subscription.belongsTo(User, { foreignKey: "userId" });

Plan.hasMany(Subscription, { foreignKey: "planId" });
Subscription.belongsTo(Plan, { foreignKey: "planId" });

User.hasMany(UsageRecord, { foreignKey: "userId" });
UsageRecord.belongsTo(User, { foreignKey: "userId" });

export { User, Plan, Subscription, UsageRecord };
