import { DataTypes } from "sequelize";
import { sequelize } from '../../db.js';
import { Category } from "./category.js";

export const Product = sequelize.define("Product", {
  name: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  image: { type: DataTypes.STRING },
  categoryId: { type: DataTypes.INTEGER },
  active: { type: DataTypes.BOOLEAN, defaultValue: true } // <-- campo para baja lógica
});

