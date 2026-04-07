import React from 'react';
import Link from 'next/link';

export default function ProductPage({ params }: { params: { slug: string } }) {
  // En el futuro, esto vendrá de una base de datos o API como Shopify
  const product = {
    name: 'Corrector de Postura 360° Pro',
    price: 29.99,
    originalPrice: 49.99,
    reviews: 428,
    rating: 4.8,
    description: 'Nuestro Corrector Cervical y Lumbar 360° está diseñado con tecnología ortopédica para realinear tu columna, eliminar el dolor de espalda baja y mejorar tu respiración al instante. Solo 15 minutos al día hacen la diferencia.',
    benefits: [
      'Alivio inmediato del dolor lumbar.',
      'Material transpirable, se puede usar bajo la ropa.',
      'Ajustable para cualquier tamaño de cuerpo.',
      'Garantía de reembolso de 30 días.'
    ]
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Navbar Minimalista Simplificado */}
      <nav className="border-b border-gray-800 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-[#14b8a6]">
            &larr; Volver a la Tienda
          </Link>
          <div className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 text-transparent bg-clip-text">
            Vital Balance.
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-12">
        {/* GALERÍA DE IMÁGENES (Lado Izquierdo) */}
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <div className="aspect-square bg-gray-900 border border-gray-800 rounded-2xl flex items-center justify-center relative overflow-hidden group">
            {/* Etiqueta de descuento */}
            <div className="absolute top-4 left-4 bg-red-500 text-white font-bold px-3 py-1 rounded shadow-lg z-10">
              -40% Dto.
            </div>
            {/* Placeholder de la imagen principal */}
            <div className="text-gray-600 text-center relative z-10">
              <svg className="w-24 h-24 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              <p>[IMG Principal del Producto]</p>
            </div>
          </div>
          
          {/* Miniaturas de la galería */}
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-gray-900 border border-gray-800 rounded-xl cursor-pointer hover:border-[#14b8a6] transition-colors flex items-center justify-center">
                <span className="text-xs text-gray-500">Img {i}</span>
              </div>
            ))}
          </div>
        </div>

        {/* DETALLES DE VENTA (Lado Derecho) */}
        <div className="w-full md:w-1/2 flex flex-col">
          
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">
            {product.name}
          </h1>

          {/* Reseñas y Social Proof */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-yellow-400">
              ★★★★★
            </div>
            <span className="text-gray-400 font-medium text-sm">
              {product.rating} ({product.reviews} clientes verificados)
            </span>
          </div>

          {/* Precios y Urgencia */}
          <div className="flex items-end gap-3 mb-4">
            <p className="text-[#14b8a6] text-4xl font-black">${product.price}</p>
            <p className="text-gray-500 text-xl font-medium line-through mb-1">${product.originalPrice}</p>
          </div>
          
          <div className="mb-8 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg flex items-center text-sm font-semibold">
            <span className="animate-pulse w-2 h-2 bg-red-500 rounded-full mr-2"></span>
            ¡Solo quedan 12 unidades disponibles en stock!
          </div>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          <ul className="mb-10 space-y-3">
            {product.benefits.map((benefit, i) => (
              <li key={i} className="flex items-start text-gray-300">
                <svg className="w-6 h-6 text-[#14b8a6] mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                {benefit}
              </li>
            ))}
          </ul>

          {/* Botón de Compra GIGANTE (Conversión) */}
          <button className="w-full py-5 bg-[#14b8a6] hover:bg-[#0d9488] text-white rounded-xl font-black text-xl mb-4 transition-all shadow-[0_0_20px_rgba(20,184,166,0.4)] hover:shadow-[0_0_30px_rgba(20,184,166,0.6)] transform hover:-translate-y-1 active:scale-95 flex justify-center items-center gap-3">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            AGREGAR AL CARRITO
          </button>
          
          <button className="w-full py-4 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-bold transition-colors">
            Comprar Ahora con PayPal
          </button>

          {/* Insignias de Confianza */}
          <div className="mt-8 pt-8 border-t border-gray-800 flex flex-wrap justify-between gap-4 text-center">
             <div className="flex flex-col items-center text-gray-500">
               <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
               <span className="text-xs uppercase font-bold tracking-wider">Pago Encriptado</span>
             </div>
             <div className="flex flex-col items-center text-gray-500">
               <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
               <span className="text-xs uppercase font-bold tracking-wider">Múltiples Pagos</span>
             </div>
             <div className="flex flex-col items-center text-gray-500">
               <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
               <span className="text-xs uppercase font-bold tracking-wider">Garantía 30 Días</span>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}
