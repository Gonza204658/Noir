
"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useDrawerAccessibility } from "@/hooks/useDrawerAccessibility";
import {
  PHEROMONES_PRICE,
  WHATSAPP_NUMBER,
} from "@/data/business";

export default function CartDrawer() {
  const {
    items,
    totalItems,
    totalPrice,
    isOpen,
    setIsOpen,
    updateQuantity,
    toggleFeromones,
    removeFromCart,
  } = useCart();
  const { setIsOpen: setFavoritesOpen } = useFavorites();
  const drawerRef = useRef<HTMLElement | null>(null);
  const closeDrawer = useCallback(() => setIsOpen(false), [setIsOpen]);

  const formatPrice = (price: number) =>
    `$${price.toLocaleString("es-CO")} COP`;

  useEffect(() => {
    if (isOpen) setFavoritesOpen(false);
  }, [isOpen, setFavoritesOpen]);

  useDrawerAccessibility(isOpen, closeDrawer, drawerRef);
  const checkoutMessage = [
    "Hola, NOIR PARFUMS. Quiero realizar el siguiente pedido:",
    "",
    ...items.flatMap(({ perfume, quantity, withFeromones }) => [
      `*${perfume.name} - ${perfume.brand}*`,
      `Presentación: ${perfume.size}`,
      `*Cantidad: ${quantity}*`,
      `*Precio: ${formatPrice(perfume.price * quantity)}*`,
      `Feromonas: ${withFeromones ? "*SÍ*" : "No"}`,
      ...(withFeromones
        ? [
            `Adicional feromonas: ${formatPrice(
              PHEROMONES_PRICE * quantity
            )}`,
          ]
        : []),
      "",
    ]),
    `*TOTAL DEL PEDIDO: ${formatPrice(totalPrice)}*`,
    "",
    "Quedo atento/a para confirmar mi pedido.",
  ].join("\n");

  const checkoutUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(checkoutMessage)}`;

  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="cart-overlay"
          onClick={() => setIsOpen(false)}
          aria-label="Cerrar carrito"
        />
      )}

      <aside
        ref={drawerRef}
        className={`cart-drawer ${isOpen ? "cart-drawer-open" : ""}`}
        aria-hidden={!isOpen}
        aria-modal="true"
        aria-labelledby="cart-title"
        role="dialog"
        tabIndex={-1}
        inert={!isOpen}
      >
        <div className="cart-header">
          <div>
            <span className="cart-eyebrow">NOIR PARFUMS</span>
            <h2 id="cart-title">Tu carrito</h2>
            <p>
              {totalItems} {totalItems === 1 ? "unidad seleccionada" : "unidades seleccionadas"}
            </p>
          </div>

          <button
            type="button"
            className="cart-close"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar carrito"
          >
            ×
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <span>✧</span>
              <h3>Tu carrito está vacío</h3>
              <p>Descubre una fragancia que deje huella.</p>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
              >
                EXPLORAR FRAGANCIAS
              </button>
            </div>
          ) : (
            items.map(({ perfume, quantity, withFeromones }) => (
              <article className="cart-item" key={perfume.id}>
                <div className="cart-item-image">
                  <Image
                    src={perfume.image}
                    alt={perfume.name}
                    fill
                    sizes="90px"
                    loading="lazy"
                  />
                </div>

                <div className="cart-item-info">
                  <span>{perfume.brand}</span>
                  <h3>{perfume.name}</h3>
                  <p>{perfume.size}</p>

                  <strong>
                    {formatPrice(perfume.price * quantity)}
                  </strong>

                  <div className="cart-item-actions">
                    <div className="cart-quantity">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(perfume.id, quantity - 1)
                        }
                        aria-label="Disminuir cantidad"
                      >
                        −
                      </button>

                      <span>{quantity}</span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(perfume.id, quantity + 1)
                        }
                        aria-label="Aumentar cantidad"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => removeFromCart(perfume.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>

                {/* ADICIONAL DE FEROMONAS */}
                <div className="cart-pheromones">
                  <label>
                    <input
                      type="checkbox"
                      checked={withFeromones}
                      onChange={(event) =>
                        toggleFeromones(
                          perfume.id,
                          event.target.checked
                        )
                      }
                    />

                    <span>
                      ¿Deseas este perfume con feromonas?
                    </span>
                  </label>

                  <p>
                    Adicional: {formatPrice(PHEROMONES_PRICE)} por unidad
                  </p>

                  {withFeromones && (
                    <strong className="pheromones-selected">
                      Feromonas agregadas:{" "}
                      {formatPrice(PHEROMONES_PRICE * quantity)}
                    </strong>
                  )}
                </div>
              </article>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total del pedido</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>

            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cart-checkout"
            >
              FINALIZAR POR WHATSAPP
            </a>

            <p>El pedido se confirmará por WhatsApp.</p>
          </div>
        )}
      </aside>
    </>
  );
}
