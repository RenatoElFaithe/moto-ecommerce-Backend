// backend/controllers/productController.js
const db = require('../db');
const productSchema = require('./productValidation');
const { getRandomImage } = require('../utils/imageFetcher');
const asyncHandler = require('express-async-handler');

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

  // 2. Desestructuramos todos los campos, incluido image_url
  const { name, description, price, stock, image_url } = value; // <--- CAMBIO AQUÍ

  // 3. Lógica para la imagen: Si el usuario dio una URL, la usamos. Si no, llamamos a Picsum.
  let finalImageUrl = image_url;
  if (!finalImageUrl) {
      finalImageUrl = await getRandomImage(); // Usa Picsum si no hay URL
  }

  // 4. Insertar en la Base de Datos (usando finalImageUrl)
  const insertQuery = `
    INSERT INTO products (name, description, price, stock, image_url)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *; 
  `;
  // Usamos finalImageUrl en la posición $5
  const { rows } = await db.query(insertQuery, [name, description, price, stock, finalImageUrl]); // <--- CAMBIO AQUÍ

  // 5. Responder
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

  // Validación
  const { error, value } = productSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  // Desestructuramos todos los campos, incluido image_url (si se envía en el PUT)
  const { name, description, price, stock, image_url } = value;

  // Note: En el PUT no estamos pidiendo que la imagen sea OBLIGATORIA si no se envía,
  // por lo que si se envía, se actualiza. Si no, se queda con el valor actual.
  
  // 1. Construir la consulta de forma dinámica para incluir image_url
  let updateParts = [];
  let updateValues = [];
  let paramIndex = 1;

  if (name !== undefined) { updateParts.push(`name = $${paramIndex++}`); updateValues.push(name); }
  if (description !== undefined) { updateParts.push(`description = $${paramIndex++}`); updateValues.push(description); }
  if (price !== undefined) { updateParts.push(`price = $${paramIndex++}`); updateValues.push(price); }
  if (stock !== undefined) { updateParts.push(`stock = $${paramIndex++}`); updateValues.push(stock); }
  if (image_url !== undefined) { updateParts.push(`image_url = $${paramIndex++}`); updateValues.push(image_url); }
  
  // Si no se envía nada para actualizar (solo id), retornamos error 400
  if (updateParts.length === 0) {
      return res.status(400).json({ error: 'No se proporcionaron campos para actualizar.' });
  }

  // Añadimos el ID al final de los valores y al final del WHERE
  updateValues.push(id);
  
  // 2. Ejecutamos el UPDATE
  const updateQuery = `
    UPDATE products
    SET ${updateParts.join(', ')}
    WHERE id = $${paramIndex}
    RETURNING *; 
  `;
  
  const { rows } = await db.query(updateQuery, updateValues);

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


// Al final, exportas las CINCO funciones
module.exports = {
  getAllProducts,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct
};