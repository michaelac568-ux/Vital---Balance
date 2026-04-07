"use client";
import React, { useState } from 'react';
import { PayPalButtons } from "@paypal/react-paypal-js";

export default function CartSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const totalAmount = "29.99";

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="w-12 h-12 bg-[#14b8a6] hover:bg-[#0d9488] text-black rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-transform hover:scale-110"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
        <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] font-bold text-white px-2 py-0.5 rounded-full border border-black">1</span>
      </button>

      {/* OVERLAY */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity" 
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SIDEBAR TIPO MODAL */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-[#09090b] border-l border-gray-800 z-[101] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-6">
          <div className="flex justify-between items-center pb-6 border-b border-gray-800">
            <h2 className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 text-transparent bg-clip-text">Tu Carrito (1)</h2>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white bg-gray-900 p-2 rounded-full">✕</button>
          </div>
          
          {/* ITEMS DEL CARRITO */}
          <div className="flex-1 overflow-y-auto py-6">
            <div className="flex gap-4 mb-4 bg-gray-900 p-4 rounded-xl border border-gray-800 transition-colors hover:border-[#14b8a6]/30">
               <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center text-gray-500 shrink-0">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
               </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm">Corrector de Postura 360° Pro</h3>
                <p className="text-[#14b8a6] font-extrabold mt-1 text-lg">${totalAmount}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2 bg-gray-800 px-2 py-1 rounded">
                    <span className="text-xs font-bold w-4 text-center">1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CHECKOUT CON PAYPAL */}
          <div className="pt-6 border-t border-gray-800 bg-[#09090b]">
            <div className="flex justify-between mb-4">
              <span className="font-semibold text-gray-400">Envío Rápido 24/48h:</span>
              <span className="font-bold text-[#14b8a6] bg-[#14b8a6]/10 px-2 py-1 rounded text-sm uppercase">Gratis (Promo)</span>
            </div>
            <div className="flex justify-between mb-6 border-b border-gray-800 pb-4">
               <span className="font-bold text-2xl">Total a Cobrar:</span>
               <span className="font-black text-2xl text-white">${totalAmount}</span>
            </div>
            
            {/* BOTONES DIRECTOS DE PAYPAL SDK */}
            <div className="z-10 relative mt-2">
               <PayPalButtons 
                 style={{ layout: "vertical", shape: "rect", color: "gold", label: "checkout" }} 
                 createOrder={(data, actions) => {
                    return actions.order.create({
                        intent: "CAPTURE",
                        purchase_units: [
                            {
                                amount: {
                                    currency_code: "USD",
                                    value: totalAmount,
                                },
                                description: "Compra en Vital Balance"
                            },
                        ],
                    });
                 }}
                 onApprove={(data, actions) => {
                    if (!actions.order) return Promise.resolve();
                    return actions.order.capture().then((details) => {
                        const name = details.payer?.name?.given_name || "Cliente";
                        alert(`¡Pago completado con éxito, ${name}! Tu pedido está en camino.`);
                        setIsOpen(false);
                        // Aquí redirigiríamos a la página de "Gracias por tu compra"
                    });
                 }}
               />
            </div>

             <div className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-2">
               <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
               Procesado por PayPal API Secure
             </div>
          </div>
        </div>
      </div>
    </>
  );
}
