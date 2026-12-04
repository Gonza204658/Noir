
import { perfumes } from "@/data/perfumes";
import ProductCard from "./ProductCard";

export default function Catalog() {
  const availablePerfumes = perfumes.filter(
    (perfume) => perfume.available
  );

  return (
    <section className="catalog-section" id="catalogo">
      <div className="section-heading">
        <span className="section-eyebrow">
          NUESTRA COLECCIÓN
        </span>

        <h2>
          Encuentra tu <span>fragancia</span>
        </h2>

        <p>
          Una selección de aromas para expresar tu esencia.
        </p>
      </div>

      <div className="catalog-grid">
        {availablePerfumes.map((perfume) => (
          <ProductCard
            key={perfume.id}
            perfume={perfume}
          />
        ))}
      </div>
    </section>
  );
}
