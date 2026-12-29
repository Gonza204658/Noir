
"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { useFavorites } from "@/context/FavoritesContext";
import { useCart } from "@/context/CartContext";
import { useDrawerAccessibility } from "@/hooks/useDrawerAccessibility";

export default function FavoritesDrawer() {
  const {
    favorites,
    totalFavorites,
    isOpen,
    setIsOpen,
    removeFavorite,
  } = useFavorites();

  const { addToCart, setIsOpen: setCartOpen } = useCart();
  const drawerRef = useRef<HTMLElement | null>(null);
  const closeDrawer = useCallback(() => setIsOpen(false), [setIsOpen]);

  useEffect(() => {
    if (isOpen) setCartOpen(false);
  }, [isOpen, setCartOpen]);

  useDrawerAccessibility(isOpen, closeDrawer, drawerRef);

  if (!isOpen) return null;

  return (
    <div className="noir-favorites-wrapper">

      {/* FONDO */}
      <button
        type="button"
        className="noir-favorites-overlay"
        onClick={() => setIsOpen(false)}
        aria-label="Cerrar favoritos"
      />

      {/* PANEL LATERAL */}
      <aside
        ref={drawerRef}
        className="noir-favorites-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="favorites-title"
        tabIndex={-1}
      >

        {/* ENCABEZADO */}
        <div className="noir-favorites-header">
          <div>
            <span className="noir-favorites-eyebrow">
              NOIR PARFUMS
            </span>

            <h2 id="favorites-title">Mis favoritos</h2>

            <p>
              {totalFavorites}{" "}
              {totalFavorites === 1
                ? "fragancia guardada"
                : "fragancias guardadas"}
            </p>
          </div>

          <button
            type="button"
            className="noir-favorites-close"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar favoritos"
          >
            ×
          </button>
        </div>

        {/* CONTENIDO */}
        <div className="noir-favorites-content">

          {favorites.length === 0 ? (

            <div className="noir-favorites-empty">

              <svg
                width="56"
                height="56"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
              </svg>

              <h3>Aún no tienes favoritos</h3>

              <p>
                Guarda las fragancias que más te gusten
                y encuéntralas fácilmente aquí.
              </p>

              <a
                href="#catalogo"
                className="noir-favorites-explore"
                onClick={() => setIsOpen(false)}
              >
                Explorar fragancias
              </a>

            </div>

          ) : (

            <div className="noir-favorites-list">

              {favorites.map((perfume) => (

                <article
                  key={perfume.id}
                  className="noir-favorite-item"
                >

                  <div className="noir-favorite-image">
                    <Image
                      src={perfume.image}
                      alt={perfume.name}
                      fill
                      sizes="100px"
                      loading="lazy"
                      className="noir-favorite-photo"
                    />
                  </div>

                  <div className="noir-favorite-info">

                    <span>{perfume.brand}</span>

                    <h3>{perfume.name}</h3>

                    <p>{perfume.size}</p>

                    <strong>
                      ${perfume.price.toLocaleString("es-CO")} COP
                    </strong>

                    <button
                      type="button"
                      className="noir-favorite-add"
                      disabled={!perfume.available}
                      onClick={() => addToCart(perfume, 1)}
                    >
                      {perfume.available
                        ? "Agregar al carrito"
                        : "No disponible"}
                    </button>

                  </div>

                  <button
                    type="button"
                    className="noir-favorite-remove"
                    onClick={() => removeFavorite(perfume.id)}
                    aria-label={`Eliminar ${perfume.name} de favoritos`}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
                    </svg>
                  </button>

                </article>

              ))}

            </div>

          )}
        </div>

        {/* PIE DEL PANEL */}
        <div className="noir-favorites-footer">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
          >
            Continuar explorando
          </button>
        </div>

      </aside>
    </div>
  );
}
