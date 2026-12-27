
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { CartProvider } from "@/context/CartContext";
import { FavoritesProvider } from "@/context/FavoritesContext";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NOIR PARFUMS | Tu esencia deja huella",
  description:
    "Descubre nuestra colección de fragancias preparadas de 30 ml. Encuentra tu esencia favorita en NOIR PARFUMS.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <FavoritesProvider>
            {children}
          </FavoritesProvider>
        </CartProvider>
      </body>
    </html>
  );
}
