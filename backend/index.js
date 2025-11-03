// backend/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middleware/errorHandler'); // <--- 1. Importa el manejador

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middlewares ---
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// --- Rutas ---

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('¡API de Moto E-commerce funcionando!');
});

// --- API RESTful ---
app.use('/api/products', productRoutes);

// --- Manejo de Errores ---
// (Debe ir DESPUÉS de todas las rutas)
app.use(errorHandler); // <--- 2. Usa el manejador

// --- Iniciar Servidor ---
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});