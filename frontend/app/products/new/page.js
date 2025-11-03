// frontend/app/products/new/page.js

"use client"; // <--- ¡Esto es crucial!

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewProductPage() {
  const router = useRouter(); 
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setIsLoading(true);
    setError(null);

    const newProduct = {
      name,
      description,
      price: parseFloat(price),
      stock: parseInt(stock),
    };

    try {
      const res = await fetch('https://moto-api-renato.onrender.com/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProduct),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Falló al crear el producto');
      }

      setIsLoading(false);
      alert('¡Moto creada con éxito!');
      router.push('/'); 

    } catch (err) {
      setIsLoading(false);
      setError(err.message);
      console.error(err);
    }
  };

  return (
    <main className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Añadir Nueva Moto
        </h1>
        <Link 
          href="/" 
          className="bg-gray-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-600"
        >
          Volver al Inicio
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
        
        {/* Campo: Nombre */}
        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
            Nombre de la Moto
          </label>
          <input
            type="text"
            id="name"
            placeholder="Ej: Yamaha MT-09"
            className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={name} 
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Campo: Descripción */}
        <div className="mb-4">
          <label htmlFor="description" className="block text-gray-700 font-semibold mb-2">
            Descripción
          </label>
          <textarea
            id="description"
            rows="4"
            placeholder="Ej: Ágil y potente, con un motor tricilíndrico..."
            className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        {/* Fila para Precio y Stock */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          {/* Campo: Precio */}
          <div className="flex-1">
            <label htmlFor="price" className="block text-gray-700 font-semibold mb-2">
              Precio
            </label>
            <input
              type="number"
              id="price"
              step="0.01"
              placeholder="Ej: 12000.00"
              className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          {/* Campo: Stock */}
          <div className="flex-1">
            <label htmlFor="stock" className="block text-gray-700 font-semibold mb-2">
              Stock (Unidades)
            </label>
            <input
              type="number"
              id="stock"
              placeholder="Ej: 5"
              className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Botón de Enviar */}
        <button 
          type="submit"
          className={`w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={isLoading}
        >
          {isLoading ? 'Creando...' : 'Crear Producto'}
        </button>

        {/* Mensaje de Error (si existe) */}
        {error && (
          <p className="text-red-500 text-center mt-4">{error}</p>
        )}
      </form>
    </main>
  );
}