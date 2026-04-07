import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PayPalProvider from "@/components/PayPalProvider";
import CartSidebar from "@/components/CartSidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vital Balance | Bienestar y Salud Ortopédica",
  description: "Equipos de terapia y soporte osteomuscular diseñados por especialistas para aliviar el dolor ciático y corregir la postura.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen relative`}>
        <PayPalProvider>
          {children}
          {/* El carrito deslizable (Global) se renderiza sobre toda la app */}
          <div className="fixed top-4 right-4 z-[9999]">
             <CartSidebar />
          </div>
        </PayPalProvider>
      </body>
    </html>
  );
}
