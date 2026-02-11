import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";
import type { Plan } from "./Plan";

type SubscriptionAttributes = {
  id: number;
  userId: number;
  planId: number;
  startDate: Date;
  isActive: boolean;
};

type SubscriptionCreationAttributes = Optional<SubscriptionAttributes, "id">;

export class Subscription extends Model<SubscriptionAttributes, SubscriptionCreationAttributes> implements SubscriptionAttributes {
  declare id: number;
  declare userId: number;
  declare planId: number;
  declare startDate: Date;
  declare isActive: boolean;
  declare Plan?: Plan;
}

Subscription.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    planId: { type: DataTypes.INTEGER, allowNull: false },
    startDate: { type: DataTypes.DATEONLY, allowNull: false },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
  },
  { sequelize, tableName: "Subscriptions", timestamps: false }
);
