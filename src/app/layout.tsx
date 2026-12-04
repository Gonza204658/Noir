
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { preload } from "react-dom";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1200&q=85";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NOIR",
  description:
    "Descubre fragancias únicas en NOIR PARFUMS. Tu esencia deja huella.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  preload(HERO_IMAGE, {
    as: "image",
    fetchPriority: "high",
  });

  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
