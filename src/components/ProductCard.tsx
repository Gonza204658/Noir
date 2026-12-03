
import { Perfume } from "@/data/perfumes";

interface ProductCardProps {
  perfume: Perfume;
}

const WHATSAPP_NUMBER = "573002666030";

export default function ProductCard({ perfume }: ProductCardProps) {
  const message = encodeURIComponent(
    `Hola, estoy interesado(a) en el perfume ${perfume.name} de ${perfume.brand}, presentación ${perfume.size}. ¿Me pueden dar más información?`
  );

  return (
    <article className="product-card">
      <div className="product-image">
        <span className="product-category">{perfume.category}</span>

        <div className="bottle-placeholder">
          <div className="bottle-cap" />
          <div className="bottle-body">
            <span>{perfume.brand}</span>
            <strong>{perfume.name}</strong>
          </div>
        </div>

        {perfume.featured && (
          <span className="product-featured">DESTACADO</span>
        )}
      </div>

      <div className="product-info">
        <span className="product-brand">{perfume.brand}</span>

        <h3>{perfume.name}</h3>

        <p className="product-size">{perfume.size}</p>

        <p className="product-price">
          {perfume.price > 0
            ? `$${perfume.price.toLocaleString("es-CO")} COP`
            : "Consultar precio"}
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
