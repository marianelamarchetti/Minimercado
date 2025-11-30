import { Category } from '../models/category.js';

// Listar todas las categorías
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll({ where: { active: true } });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener categorías' });
  }
};


// Crear nueva categoría
export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const category = await Category.create({ name });
    res.status(201).json(category);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al crear categoría' });
  }
};

// Actualizar categoría
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ message: 'Categoría no encontrada' });
    category.name = name;
    await category.save();
    res.json(category);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al actualizar categoría' });
  }
};

// Eliminar categoría
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByPk(id);

    if (!category) return res.status(404).json({ message: 'Categoría no encontrada' });

    category.active = false;
    await category.save();

    res.json({ message: 'Categoría deshabilitada correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al deshabilitar categoría' });
  }
};

