import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

type PlanAttributes = {
  id: number;
  name: string;
  monthlyQuota: number;
  extraChargePerUnit: string;
};

type PlanCreationAttributes = Optional<PlanAttributes, "id">;

export class Plan extends Model<PlanAttributes, PlanCreationAttributes> implements PlanAttributes {
  declare id: number;
  declare name: string;
  declare monthlyQuota: number;
  declare extraChargePerUnit: string;
}

Plan.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    monthlyQuota: { type: DataTypes.INTEGER, allowNull: false },
    extraChargePerUnit: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
  },
  { sequelize, tableName: "Plans", timestamps: false }
);
