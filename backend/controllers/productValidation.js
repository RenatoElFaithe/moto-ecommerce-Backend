// backend/controllers/productValidation.js
const Joi = require('joi');

const productSchema = Joi.object({
  name: Joi.string().min(3).max(255).required(),
  description: Joi.string().allow(null, ''), // Permite que sea nulo o vacío
  price: Joi.number().positive().required(), // Precio positivo y requerido
  stock: Joi.number().integer().min(0).default(0), // Entero, mínimo 0
  // ⬇️ CAMBIO CLAVE: Permite que el usuario envíe una URL opcional ⬇️
  image_url: Joi.string().uri().allow(null, '') 
});

module.exports = productSchema;