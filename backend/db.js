// backend/db.js
require('dotenv').config();
const { Pool } = require('pg');

const isProduction = process.env.NODE_ENV === 'production';

// Configuración de la conexión
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // SSL es requerido para la conexión EXTERNA (local/dev)
  // NO es requerido para la conexión INTERNA (producción/Render)
  ssl: isProduction ? false : { rejectUnauthorized: false }
});

// Función para hacer consultas
const query = (text, params) => pool.query(text, params);

module.exports = {
  query
};