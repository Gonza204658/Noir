
"use client";

import { useState } from "react";
import Image from "next/image";
import Brands from "@/components/Brands";
import Catalog from "@/components/Catalog";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { totalItems, setIsOpen } = useCart();

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="inicio">
      {/* ENCABEZADO */}
      <header className="site-header">

        {/* LOGO */}
        <a
          href="#inicio"
          className="brand"
          aria-label="Volver al inicio - NOIR Parfums"
          onClick={closeMenu}
        >
          <Image
            src="/imagenes/logo/logo_noir.webp"
            alt="Logo NOIR PARFUMS"
            width={40}
            height={50}
            className="brand-symbol"
            priority
            style={{
              width: "40px",
              height: "auto",
              objectFit: "contain",
            }}
          />

          <div>
            <div className="brand-name">NOIR</div>
            <span className="brand-subtitle">PARFUMS</span>
          </div>
        </a>

        {/* NAVEGACIÓN */}
        <nav className={`main-nav ${menuOpen ? "mobile-open" : ""}`}>
          <a href="#catalogo" onClick={closeMenu}>
            CATÁLOGO
          </a>

          <a href="#marcas" onClick={closeMenu}>
            MARCAS
          </a>

          <a href="#contacto" onClick={closeMenu}>
            CONTACTO
          </a>
        </nav>

        {/* ICONO DEL CARRITO */}
        <div className="header-actions">
          <button
            type="button"
            className="header-cart"
            onClick={() => setIsOpen(true)}
            aria-label={`Abrir carrito con ${totalItems} unidades`}
            title="Abrir carrito"
          >
            <svg
              className="cart-icon"
              viewBox="0 0 24 24"
              width="27"
              height="27"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {totalItems > 0 && (
              <span className="cart-count">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* BOTÓN MENÚ MÓVIL */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          <span
            className={
              menuOpen
                ? "menu-line line-one active"
                : "menu-line line-one"
            }
          />

          <span
            className={
              menuOpen
                ? "menu-line line-two active"
                : "menu-line line-two"
            }
          />

          <span
            className={
              menuOpen
                ? "menu-line line-three active"
                : "menu-line line-three"
            }
          />
        </button>
      </header>

      {/* PORTADA PRINCIPAL */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">
            EL ARTE DE LA ESENCIA
          </span>

          <h1>
            Tu esencia
            <br />
            deja <span>huella.</span>
          </h1>

          <p className="hero-description">
            Descubre fragancias que expresan tu personalidad.
          </p>

          <a
            href="#catalogo"
            className="hero-button"
          >
            EXPLORAR FRAGANCIAS
          </a>
        </div>
      </section>

      {/* SECCIÓN DE MARCAS */}
      <Brands />

      {/* CATÁLOGO DE FRAGANCIAS */}
      <Catalog />

      {/* INFORMACIÓN Y PIE DE PÁGINA */}
      <Footer />

      {/* PANEL LATERAL DEL CARRITO */}
      <CartDrawer />
    </main>
  );
}
