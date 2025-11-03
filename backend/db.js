// backend/db.js
require('dotenv').config();
const { Pool } = require('pg');

// Configuración de la conexión usando la DATABASE_URL de Render
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Si usas el plan gratuito de Render, puede que necesites SSL
  ssl: {
    rejectUnauthorized: false
  }
});

// Función para hacer consultas
const query = (text, params) => pool.query(text, params);

module.exports = {
  query
};