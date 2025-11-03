// backend/routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// GET /api/products - Listar todos
router.get('/', productController.getAllProducts);

// POST /api/products - Crear uno nuevo
router.post('/', productController.createProduct);

// GET /api/products/:id - Obtener uno
router.get('/:id', productController.getProductById);

// PUT /api/products/:id - Actualizar uno
router.put('/:id', productController.updateProduct);

// DELETE /api/products/:id - Eliminar uno
router.delete('/:id', productController.deleteProduct);

module.exports = router;