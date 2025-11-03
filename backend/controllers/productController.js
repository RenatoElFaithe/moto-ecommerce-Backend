// backend/controllers/productController.js
const db = require('../db');
const productSchema = require('./productValidation');
const { getRandomImage } = require('../utils/imageFetcher');
const asyncHandler = require('express-async-handler'); // <--- 1. Importamos

// GET /api/products - Listar todos los productos
const getAllProducts = asyncHandler(async (req, res) => {
  const { rows } = await db.query('SELECT * FROM products');
  res.status(200).json(rows);
});

// POST /api/products - Crear un nuevo producto
const createProduct = asyncHandler(async (req, res) => {
  // 1. Validar
  const { error, value } = productSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const { name, description, price, stock } = value;

  // 2. Obtener imagen
  const imageUrl = await getRandomImage();

  // 3. Insertar
  const insertQuery = `
    INSERT INTO products (name, description, price, stock, image_url)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *; 
  `;
  const { rows } = await db.query(insertQuery, [name, description, price, stock, imageUrl]);

  // 4. Responder
  res.status(201).json(rows[0]);
});

// GET /api/products/:id - Obtener un producto por ID
const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params; 
  const { rows } = await db.query('SELECT * FROM products WHERE id = $1', [id]);

  if (rows.length === 0) {
    return res.status(404).json({ error: 'Moto no encontrada' });
  }
  res.status(200).json(rows[0]);
});

// PUT /api/products/:id - Actualizar un producto
const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // 1. Validar
  const { error, value } = productSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const { name, description, price, stock } = value;

  // 2. Actualizar
  const updateQuery = `
    UPDATE products
    SET name = $1, description = $2, price = $3, stock = $4
    WHERE id = $5
    RETURNING *; 
  `;
  const { rows } = await db.query(updateQuery, [name, description, price, stock, id]);

  // 3. Verificar y responder
  if (rows.length === 0) {
    return res.status(404).json({ error: 'Moto no encontrada' });
  }
  res.status(200).json(rows[0]);
});

// DELETE /api/products/:id - Eliminar un producto
const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { rows } = await db.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

  if (rows.length === 0) {
    return res.status(404).json({ error: 'Moto no encontrada' });
  }
  res.status(200).json({ message: 'Moto eliminada con éxito' });
});


// Al final, exportas todas las funciones
module.exports = {
  getAllProducts,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct
};