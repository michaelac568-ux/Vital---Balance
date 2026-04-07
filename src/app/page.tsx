import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white selection:bg-[#14b8a6] selection:text-white font-sans">
      
      {/* Navbar Minimalista */}
      <nav className="fixed top-0 w-full bg-[#09090b]/80 backdrop-blur-md border-b border-gray-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 text-transparent bg-clip-text">
            Vital Balance.
          </div>
          <div className="hidden md:flex space-x-8 text-sm text-gray-300">
            <a href="#" className="hover:text-[#14b8a6] transition-colors">Inicio</a>
            <a href="#catalogo" className="hover:text-[#14b8a6] transition-colors">Catálogo</a>
            <a href="#" className="hover:text-[#14b8a6] transition-colors">Sobre Nosotros</a>
            <a href="#" className="hover:text-[#14b8a6] transition-colors">Rastrea tu pedido</a>
          </div>
          <div className="flex items-center">
            {/* Ícono de carrito SVG */}
            <button className="text-gray-300 hover:text-white relative">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              <span className="absolute -top-2 -right-2 bg-[#14b8a6] text-[10px] font-bold px-1.5 py-0.5 rounded-full">0</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16">
        
        {/* HERO SECTION MEJORADO CON PATRÓN DE FONDO */}
        <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between min-h-[70vh]">
          {/* Luz decorativa y Grid de fondo sutil */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#14b8a6] rounded-full blur-[150px] opacity-10 pointer-events-none" />

          {/* Texto de Venta */}
          <div className="relative z-10 w-full md:w-1/2 flex flex-col items-start text-left md:pr-12 pt-10 md:pt-0">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-[#14b8a6]/40 bg-[#14b8a6]/10 text-[#14b8a6] text-xs font-semibold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-[#14b8a6] animate-pulse mr-2"></span> Top Ventas 2026
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
              Tu postura correcta. <br/>
              <span className="text-[#14b8a6]">Tu dolor solucionado.</span>
            </h1>
            
            <p className="text-lg text-gray-400 mb-8 max-w-lg font-light leading-relaxed">
              Equipos de terapia y soporte osteomuscular diseñados por especialistas para aliviar el dolor ciático y corregir la postura, sin pastillas ni efectos secundarios.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10 w-full sm:w-auto">
              <a href="#catalogo" className="px-8 py-4 bg-[#14b8a6] text-white rounded-lg font-bold text-center transition-transform hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(20,184,166,0.3)] will-change-transform">
                Comprar Ahora
              </a>
              <button className="px-8 py-4 bg-transparent border border-gray-700 text-gray-300 rounded-lg font-bold hover:bg-gray-800 transition-colors">
                Saber Más
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-6 text-sm text-gray-400 border-t border-gray-800 pt-6 w-full">
              <div className="flex items-center gap-2"><svg className="w-5 h-5 text-[#14b8a6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Envío Gratis 24/48h</div>
              <div className="flex items-center gap-2"><svg className="w-5 h-5 text-[#14b8a6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg> Pago Seguro</div>
            </div>
          </div>

          {/* Imagen Hero Dinámica (Placeholder estilo cristal) */}
          <div className="relative z-10 w-full md:w-1/2 mt-12 md:mt-0 flex justify-center">
            <div className="relative w-full aspect-square max-w-md bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700 shadow-2xl overflow-hidden flex items-center justify-center group">
              <div className="absolute inset-0 bg-[#14b8a6]/20 mix-blend-overlay group-hover:bg-[#14b8a6]/30 transition-colors"></div>
              {/* Aquí irá la foto del producto, por ahora un texto representativo */}
              <div className="text-center p-6">
                <svg className="w-24 h-24 text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <p className="text-gray-400 font-medium">[Imagen Profesional del Producto Estrella]</p>
                <p className="text-sm text-gray-500 mt-2">Ej. Cinturón Lumbar Decompresión</p>
              </div>
            </div>
          </div>
        </section>

        {/* CATÁLOGO DESTACADO */}
        <section id="catalogo" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-24 border-t border-gray-800">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ayuda real. Resultados Reales.</h2>
            <p className="text-gray-400">Descubre nuestros productos no-eléctricos con más reseñas positivas este mes.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Producto 1 */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-[#14b8a6]/50 transition-colors group cursor-pointer">
              <div className="h-64 bg-gray-800 flex items-center justify-center text-gray-600 relative">
                <span className="absolute top-3 left-3 bg-[#14b8a6] text-black text-xs font-bold px-2 py-1 rounded">MÁS VENDIDO</span>
                [IMG Corrector]
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg group-hover:text-[#14b8a6] transition-colors">Corrector de Postura 360°</h3>
                </div>
                <div className="flex items-center gap-1 mb-3 text-yellow-400 text-sm">
                  ★★★★★ <span className="text-gray-500 text-xs ml-1">(428 reseñas)</span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-gray-500 line-through">$49.99</p>
                    <p className="text-[#14b8a6] font-bold text-xl">$29.99</p>
                  </div>
                  <button className="bg-white text-black p-2 rounded-lg hover:bg-gray-200"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg></button>
                </div>
              </div>
            </div>

            {/* Producto 2 */}
             <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-[#14b8a6]/50 transition-colors group cursor-pointer">
              <div className="h-64 bg-gray-800 flex items-center justify-center text-gray-600">
                [IMG Almohada]
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg group-hover:text-[#14b8a6] transition-colors">Almohada Cervical Cloud</h3>
                </div>
                 <div className="flex items-center gap-1 mb-3 text-yellow-400 text-sm">
                  ★★★★★ <span className="text-gray-500 text-xs ml-1">(156 reseñas)</span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-gray-500 line-through">$60.00</p>
                    <p className="text-[#14b8a6] font-bold text-xl">$35.00</p>
                  </div>
                  <button className="bg-white text-black p-2 rounded-lg hover:bg-gray-200"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg></button>
                </div>
              </div>
            </div>

             {/* Producto 3 */}
             <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-[#14b8a6]/50 transition-colors group cursor-pointer">
              <div className="h-64 bg-gray-800 flex items-center justify-center text-gray-600">
                [IMG Tapete]
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg group-hover:text-[#14b8a6] transition-colors">Esterilla de Acupresión</h3>
                </div>
                 <div className="flex items-center gap-1 mb-3 text-yellow-500 text-sm">
                  ★★★★☆ <span className="text-gray-500 text-xs ml-1">(89 reseñas)</span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-gray-500 line-through">$45.00</p>
                    <p className="text-[#14b8a6] font-bold text-xl">$24.50</p>
                  </div>
                  <button className="bg-white text-black p-2 rounded-lg hover:bg-gray-200"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg></button>
                </div>
              </div>
            </div>

            {/* Producto 4 */}
             <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-[#14b8a6]/50 transition-colors group cursor-pointer">
              <div className="h-64 bg-gray-800 flex items-center justify-center text-gray-600">
                [IMG Rodillo]
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg group-hover:text-[#14b8a6] transition-colors">Rodillo de Cuarzo Frío</h3>
                </div>
                 <div className="flex items-center gap-1 mb-3 text-yellow-400 text-sm">
                  ★★★★★ <span className="text-gray-500 text-xs ml-1">(210 reseñas)</span>
                </div>
                <div className="flex justify-between items-end">
                   <div>
                    <p className="text-sm text-gray-500 line-through">$30.00</p>
                    <p className="text-[#14b8a6] font-bold text-xl">$15.99</p>
                  </div>
                  <button className="bg-white text-black p-2 rounded-lg hover:bg-gray-200"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg></button>
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-800 bg-[#09090b] pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <div className="mb-4 md:mb-0">
            <span className="text-xl font-bold text-gray-300 mr-2">Vital Balance.</span>
            © 2026. Todos los derechos reservados.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Políticas de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos del Servicio</a>
            <a href="#" className="hover:text-white transition-colors">Contacto</a>
          </div>
        </div>
      </footer>
      
    </div>
  );
}
