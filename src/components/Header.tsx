
"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export default function Header({
  searchTerm,
  onSearchChange,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const cart = useCart();
  const favorites = useFavorites();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="noir-header">
      <div className="noir-header-inner">

        {/* MENÚ MÓVIL */}
        <button
          type="button"
          className="noir-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="noir-navigation"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>

        {/* LOGO */}
        <a
          href="#inicio"
          className="noir-brand"
          onClick={closeMenu}
          aria-label="NOIR PARFUMS - Inicio"
        >
          <Image
            src="/imagenes/logo/logo_noir.webp"
            alt="NOIR PARFUMS"
            width={40}
            height={50}
            sizes="40px"
            loading="eager"
            fetchPriority="high"
            className="noir-brand-symbol"
          />

          <div className="noir-brand-text">
            <span className="noir-brand-name">NOIR</span>
            <span className="noir-brand-subtitle">
              PARFUMS
            </span>
          </div>
        </a>

        {/* NAVEGACIÓN */}
        <nav
          id="noir-navigation"
          className={`noir-nav ${menuOpen ? "mobile-open" : ""}`}
          aria-label="Navegación principal"
        >
          <a href="#inicio" onClick={closeMenu}>
            Inicio
          </a>

          <a href="#catalogo" onClick={closeMenu}>
            Catálogo
          </a>

          <a href="#marcas" onClick={closeMenu}>
            Marcas
          </a>

          <a href="#contacto" onClick={closeMenu}>
            Contacto
          </a>
        </nav>

        {/* BUSCADOR */}
        <form
          className="noir-header-search"
          onSubmit={(event) => {
            event.preventDefault();

            document
              .getElementById("catalogo")
              ?.scrollIntoView({ behavior: "smooth" });

            closeMenu();
          }}
        >
          <button type="submit" aria-label="Buscar">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 5 5" />
            </svg>
          </button>

          <input
            type="search"
            placeholder="Busca tu fragancia..."
            value={searchTerm}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            aria-label="Buscar fragancias"
          />
          {searchTerm && (
            <button
              type="button"
              className="noir-search-clear"
              onClick={() => onSearchChange("")}
              aria-label="Limpiar búsqueda"
            >
              ×
            </button>
          )}
        </form>

        {/* ACCIONES */}
        <div className="noir-header-actions">

          {/* FAVORITOS */}
          <button
            type="button"
            className="noir-header-action"
            onClick={() => {
              cart.setIsOpen(false);
              favorites.setIsOpen(true);
              closeMenu();
            }}
            aria-label={`Abrir favoritos: ${favorites.totalFavorites}`}
            title="Mis favoritos"
          >
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
            </svg>

            {favorites.totalFavorites > 0 && (
              <span className="noir-action-count">
                {favorites.totalFavorites}
              </span>
            )}
          </button>

          {/* CARRITO */}
          <button
            type="button"
            className="noir-header-action"
            onClick={() => {
              favorites.setIsOpen(false);
              cart.setIsOpen(true);
              closeMenu();
            }}
            aria-label={`Abrir carrito: ${cart.totalItems} unidades`}
            title="Mi carrito"
          >
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 7h12l2 14H4L6 7Z" />
              <path d="M9 9V5a3 3 0 0 1 6 0v4" />
            </svg>

            {cart.totalItems > 0 && (
              <span className="noir-action-count">
                {cart.totalItems}
              </span>
            )}
          </button>

        </div>
      </div>
    </header>
  );
}
