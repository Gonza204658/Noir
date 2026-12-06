
"use client";

import { useMemo, useState } from "react";
import { perfumes } from "@/data/perfumes";
import ProductCard from "./ProductCard";

type GenderFilter = "todos" | "hombre" | "mujer" | "unisex";

const WHATSAPP_NUMBER = "573117065527";

function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export default function Catalog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [genderFilter, setGenderFilter] =
    useState<GenderFilter>("todos");

  const availablePerfumes = useMemo(() => {
    const normalizedSearch = normalizeText(searchTerm);

    return perfumes.filter((perfume) => {
      const matchesGender =
        genderFilter === "todos" ||
        perfume.gender === genderFilter;

      const searchableText = normalizeText(
        `${perfume.name} ${perfume.brand} ${perfume.id}`
      );

      const matchesSearch =
        normalizedSearch === "" ||
        searchableText.includes(normalizedSearch);

      return (
        perfume.available &&
        matchesGender &&
        matchesSearch
      );
    });
  }, [searchTerm, genderFilter]);

  const requestedPerfume = searchTerm.trim() || 
    (genderFilter === "todos" ? "un perfume" : `perfumes para ${genderFilter}`);

  const whatsappMessage = encodeURIComponent(
    `Hola, NOIR PARFUMS. Estoy buscando ${requestedPerfume}, pero no lo encuentro disponible en el catálogo. ¿Podrían conseguirlo para mí?`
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

      <div className="catalog-tools">
        <div className="catalog-search">
          <span className="search-icon">⌕</span>

          <input
            type="search"
            placeholder="Busca tu perfume, marca o referencia..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
            aria-label="Buscar perfumes"
          />

          {searchTerm && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setSearchTerm("")}
              aria-label="Limpiar búsqueda"
            >
              ×
            </button>
          )}
        </div>

        <div className="catalog-filters">
          {(
            [
              ["todos", "Todos"],
              ["hombre", "Hombre"],
              ["mujer", "Mujer"],
              ["unisex", "Unisex"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`catalog-filter ${
                genderFilter === value ? "active" : ""
              }`}
              onClick={() => setGenderFilter(value)}
              aria-pressed={genderFilter === value}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {availablePerfumes.length > 0 ? (
        <>
          <p className="catalog-results">
            {availablePerfumes.length}{" "}
            {availablePerfumes.length === 1
              ? "fragancia encontrada"
              : "fragancias encontradas"}
          </p>

          <div className="catalog-grid">
            {availablePerfumes.map((perfume) => (
              <ProductCard
                key={`${perfume.id}-${perfumes.indexOf(perfume)}`}
                perfume={perfume}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="catalog-empty">
          <span className="empty-icon">✧</span>

          <span className="section-eyebrow">
            NOIR PARFUMS
          </span>

          <h3>
            ¿No encuentras tu <span>fragancia</span>?
          </h3>

          <p>
            Perfume no disponible por ahora, pero si quieres
            este perfume, ¡contáctanos y te lo conseguiremos!
            Todo es posible con nosotros.
          </p>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="empty-whatsapp-button"
          >
            CONTACTAR POR WHATSAPP
          </a>

          <button
            type="button"
            className="empty-back-button"
            onClick={() => {
              setSearchTerm("");
              setGenderFilter("todos");
            }}
          >
            VOLVER AL CATÁLOGO
          </button>
        </div>
      )}
    </section>
  );
}
