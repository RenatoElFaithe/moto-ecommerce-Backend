// backend/utils/imageFetcher.js
const axios = require('axios');

// Lorem Picsum nos da una URL de imagen aleatoria
// Usamos 640x480 como tamaño estándar para las motos
const PICSUM_URL = 'https://picsum.photos/640/480';

const getRandomImage = async () => {
  try {
    // Hacemos una petición GET a Picsum
    const response = await axios.get(PICSUM_URL);

    // ¡Truco! Picsum redirige a la URL final de la imagen.
    // `response.request.res.responseUrl` nos da esa URL final.
    return response.request.res.responseUrl;

  } catch (error) {
    console.error('Error al obtener imagen de Picsum:', error.message);
    // Si Picsum falla, usamos una imagen genérica
    return 'https://via.placeholder.com/640x480.png?text=Moto+No+Disponible';
  }
};

module.exports = { getRandomImage };