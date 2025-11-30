import { DataTypes } from "sequelize";
import { sequelize } from '../../db.js';
import { User } from "./user.js";

export const Order = sequelize.define("Order", {
    orderNumber: { type: DataTypes.STRING, unique: true },
    total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    status: {
        type: DataTypes.ENUM("pendiente", "confirmado", "preparando", "entregado", "cancelado"),
        defaultValue: "pendiente"
    }
}, {
    timestamps: true,     
    paranoid: true        
});



