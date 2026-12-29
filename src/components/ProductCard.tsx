"use client";

import { memo, useState } from "react";
import Image from "next/image";
import type { Perfume } from "@/data/perfumes";
import { useCart } from "@/context/CartContext";
import FavoriteButton from "./FavoriteButton";

interface ProductCardProps {
  perfume: Perfume;
  initiallyVisible?: boolean;
  firstInResults?: boolean;
}

function ProductCard({
  perfume,
  initiallyVisible = false,
  firstInResults = false,
}: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(perfume, quantity);
    setQuantity(1);
  };

  const gender =
    perfume.gender === "hombre"
      ? "Hombre"
      : perfume.gender === "mujer"
        ? "Mujer"
        : "Unisex";

  return (
    <article className="noir-product-card">

      {/* IMAGEN DEL PERFUME */}
      <div className="noir-product-image">

        <Image
          src={perfume.image}
          alt={`${perfume.name} - ${perfume.brand}`}
          fill
          sizes="(max-width: 700px) calc(50vw - 18px), (max-width: 1100px) calc(33.33vw - 24px), (max-width: 1440px) calc(25vw - 30px), 306px"
          className="noir-product-photo"
          loading={initiallyVisible ? "eager" : "lazy"}
          fetchPriority={firstInResults ? "high" : "auto"}
        />

        <FavoriteButton perfumeId={perfume.id} />

        {perfume.featured && (
          <span className="noir-product-featured">
            Destacado
          </span>
        )}

      </div>

      {/* INFORMACIÓN DEL PERFUME */}
      <div className="noir-product-info">

        <span className="noir-product-brand">
          {perfume.brand}
        </span>

        <h3 className="noir-product-name">
          {perfume.name}
        </h3>

        <div className="noir-product-meta">
          <span>{perfume.size}</span>
          <span>·</span>
          <span>{gender}</span>
        </div>

        <div className="noir-product-purchase">

          <p className="noir-product-price">
            ${perfume.price.toLocaleString("es-CO")}
            <small> COP</small>
          </p>

          <div className="noir-quantity-selector">
            <button
              type="button"
              disabled={quantity === 1}
              onClick={() =>
                setQuantity((current) =>
                  Math.max(1, current - 1)
                )
              }
              aria-label="Disminuir cantidad"
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={() =>
                setQuantity((current) => current + 1)
              }
              aria-label="Aumentar cantidad"
            >
              +
            </button>
          </div>

        </div>

        {/* BOTÓN DE COMPRA */}
        <button
          type="button"
          className="noir-product-button"
          onClick={handleAddToCart}
          disabled={!perfume.available}
        >
          <span>
            {perfume.available
              ? "Agregar al carrito"
              : "No disponible"}
          </span>

          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>

      </div>
    </article>
  );
}

export default memo(ProductCard);
