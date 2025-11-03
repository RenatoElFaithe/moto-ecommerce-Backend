// frontend/app/page.js
import Link from 'next/link'; // <--- ¡Asegúrate de que esto esté!

// Función para Cargar los Productos desde tu API de Render
async function getProducts() {
  const apiUrl = 'https://moto-api-renato.onrender.com/api/products';
  try {
    const res = await fetch(apiUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error('Falló al cargar los productos');
    return res.json();
  } catch (error) {
    console.error(error);
    return []; 
  }
}

// Esta es tu página principal
export default async function Home() {
  const products = await getProducts();

  return (
    <main>
      {/* ================================== */}
      {/* SECCIÓN 1: HERO (BANNER)       */}
      {/* ================================== */}
      <section className="relative h-[600px] flex items-center justify-center text-center text-white p-4">
        <img 
          src="https://images.unsplash.com/photo-1621360049283-f0b17b3536c4?fit=crop&w=1920&h=1080&q=80"
          alt="Banner principal de moto"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 -z-10"></div>
        
        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
            Gestor de Inventario
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Administra el catálogo de tu tienda de motos.
          </p>
          
          {/* --- AQUÍ ESTÁ EL LINK CORRECTO --- */}
          <Link 
            href="/products/new"
            className="bg-white text-black font-bold py-3 px-8 rounded-full text-lg transition-transform hover:scale-105"
          >
            Añadir Nueva Moto
          </Link>
        </div>
      </section>

      {/* ================================== */}
      {/* SECCIÓN 2: GRID DE PRODUCTOS     */}
      {/* ================================== */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-sm font-semibold uppercase text-gray-500 mb-4 ml-2">
            Inventario Actual
          </h2>

          {products.length === 0 ? (
            <p className="text-gray-500 text-center text-lg py-12">
              No hay motos en el inventario. Haz clic en "Añadir Nueva Moto" para empezar.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div 
                  key={product.id} 
                  className="bg-gray-50 rounded-xl shadow-lg overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl"
                >
                  <div className="h-64 w-full">
                    <img 
                      src={product.image_url} 
                      alt={product.name} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-4 flex-grow">{product.description}</p>
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-2xl font-bold text-green-600">${product.price}</span>
                      <span className="text-md font-semibold text-gray-500">Stock: {product.stock}</span>
                    </div>
                    <div className="flex gap-3">
                      <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700">
                        Editar
                      </button>
                      <button className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700">
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}