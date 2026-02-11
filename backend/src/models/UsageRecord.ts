import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

type UsageRecordAttributes = {
  id: number;
  userId: number;
  action: string;
  usedUnits: number;
  createdAt: Date;
};

type UsageRecordCreationAttributes = Optional<UsageRecordAttributes, "id" | "createdAt">;

export class UsageRecord extends Model<UsageRecordAttributes, UsageRecordCreationAttributes> implements UsageRecordAttributes {
  declare id: number;
  declare userId: number;
  declare action: string;
  declare usedUnits: number;
  declare createdAt: Date;
}

UsageRecord.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    action: { type: DataTypes.STRING, allowNull: false },
    usedUnits: { type: DataTypes.INTEGER, allowNull: false },
    createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
  },
  { sequelize, tableName: "UsageRecords", updatedAt: false, createdAt: "createdAt" }
);
