import { DataTypes } from "sequelize";
import { sequelize } from '../../db.js';

export const User = sequelize.define("User", {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.TEXT },
    role: { type: DataTypes.ENUM("admin", "user"), defaultValue: "user" }
});
