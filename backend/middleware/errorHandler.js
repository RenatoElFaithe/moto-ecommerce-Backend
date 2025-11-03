// backend/middleware/errorHandler.js

const errorHandler = (err, req, res, next) => {
  // Logueamos el error para verlo en la consola (importante para debug)
  console.error(err.stack);

  // Enviamos una respuesta genérica de error 500
  // (No queremos filtrar los detalles del error al cliente por seguridad)
  res.status(500).json({
    error: 'Error interno del servidor',
    // En desarrollo, es útil ver el mensaje. En producción, podrías quitarlo.
    message: err.message 
  });
};

module.exports = errorHandler;