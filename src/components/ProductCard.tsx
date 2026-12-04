
import Image from "next/image";
import { Perfume } from "@/data/perfumes";

interface ProductCardProps {
  perfume: Perfume;
}

const WHATSAPP_NUMBER = "573117065527"; // Número de WhatsApp en formato internacional sin signos ni espacios   

export default function ProductCard({ perfume }: ProductCardProps) {
  const message = encodeURIComponent(
    `Hola, estoy interesado(a) en ${perfume.name} de ${perfume.brand}, presentación de ${perfume.size}, por $${perfume.price.toLocaleString("es-CO")} COP. ¿Está disponible?`
  );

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
          loading={perfume.id === "liquid-brun" ? "eager" : "lazy"}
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

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="product-button"
        >
          COMPRAR POR WHATSAPP
        </a>
      </div>
    </article>
  );
}
