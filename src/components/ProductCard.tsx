"use client";

import { useState } from "react";
import Image from "next/image";
import { Perfume } from "@/data/perfumes";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  perfume: Perfume;
}

export default function ProductCard({ perfume }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart} = useCart();

  const handleAddToCart = () => {
    addToCart(perfume, quantity);
    setQuantity(1);
  };

  return (
    <article className="product-card">
      <div className="product-image">
        <span className="product-category">
          {perfume.gender === "hombre"
            ? "Hombre"
            : perfume.gender === "mujer"
              ? "Mujer"
              : "Unisex"}
        </span>

        <Image
          src={perfume.image}
          alt={`${perfume.name} - ${perfume.brand}`}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw"
          className="product-photo"
          loading={
            perfume.id === "liquid-brun" || perfume.id === "yum-boujee"
              ? "eager"
              : "lazy"
          }
        />

        {perfume.featured && (
          <span className="product-featured">DESTACADO</span>
        )}
      </div>

      <div className="product-info">
        <span className="product-brand">{perfume.brand}</span>

        <h3>{perfume.name}</h3>

        <p className="product-size">{perfume.size}</p>

        <p className="product-price">
          ${perfume.price.toLocaleString("es-CO")} COP
        </p>

        <div className="product-quantity">
          <span>CANTIDAD</span>

          <div className="quantity-selector">
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              aria-label="Disminuir cantidad"
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={() => setQuantity((current) => current + 1)}
              aria-label="Aumentar cantidad"
            >
              +
            </button>
          </div>
        </div>

        <button
          type="button"
          className="product-button"
          onClick={handleAddToCart}
          disabled={!perfume.available}
        >
          AGREGAR AL CARRITO
        </button>
      </div>
    </article>
  );
}