import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

type UserAttributes = {
  id: number;
  name: string;
};

type UserCreationAttributes = Optional<UserAttributes, "id">;

export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  declare id: number;
  declare name: string;
}

User.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false }
  },
  { sequelize, tableName: "Users", timestamps: false }
);
