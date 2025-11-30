import { Product, Category } from '../models/index.js';
import { Op } from "sequelize";

export const getProducts = async (req, res) => {
  const { q, category } = req.query;
  const where = { active: true }; // solo productos activos
  if (q) where.name = { [Op.like]: `%${q}%` };
  if (category) where.categoryId = category;

  try {
    const products = await Product.findAll({ where, include: Category });
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ 
      where: { id: req.params.id, active: true }, 
      include: Category 
    });
    if (!product) return res.status(404).json({ msg: 'Producto no encontrado' });
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

export const createProduct = async (req, res) => {
    try {
        const { name, price, categoryId} = req.body;
        const image = req.file ? `/${req.file.path.replace('\\\\', '/')}` : null;
        const p = await Product.create({ name, price, image, categoryId});
        res.json({ msg: 'Producto creado', product: p });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};


export const updateProduct = async (req, res) => {
    try {
        const { name, price, categoryId} = req.body;
        const product = await Product.findByPk(req.params.id);
        if (!product) return res.status(404).json({ msg: 'Producto no encontrado' });
        if (req.file) product.image = `/${req.file.path.replace('\\\\', '/')}`;
        product.name = name ?? product.name;
        product.price = price ?? product.price;
        product.categoryId = categoryId ?? product.categoryId;
        await product.save();
        res.json({ msg: 'Producto actualizado', product });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};


export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Producto no encontrado' });

    product.active = false;
    await product.save();

    res.json({ msg: 'Producto deshabilitado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};
