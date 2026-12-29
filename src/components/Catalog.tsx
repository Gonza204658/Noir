
"use client";

import { useMemo, useState } from "react";
import { perfumes } from "@/data/perfumes";
import { WHATSAPP_NUMBER } from "@/data/business";
import ProductCard from "./ProductCard";
import { aromaticProfiles } from "@/data/aromaticProfiles";

type GenderFilter = "todos" | "hombre" | "mujer" | "unisex";

interface CatalogProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

function normalizeText(value: string = "") {
  return (value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export default function Catalog({
  searchTerm,
  onSearchChange: setSearchTerm,
}: CatalogProps) {
  const [genderFilter, setGenderFilter] =
    useState<GenderFilter>("todos");

  const availablePerfumes = useMemo(() => {
    const normalizedSearch = normalizeText(searchTerm);

    return perfumes.filter((perfume) => {
      const matchesGender =
        genderFilter === "todos" ||
        perfume.gender === genderFilter;

      const searchableText = normalizeText(
        `${perfume.name} ${perfume.brand} ${perfume.id} ${
          perfume.olfactoryDetails?.aromaticProfiles
            .map((profile) => aromaticProfiles[profile].name)
            .join(" ") ?? ""
        }`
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

  const requestedPerfume =
    searchTerm.trim() ||
    (genderFilter === "todos"
      ? "un perfume"
      : `perfumes para ${genderFilter}`);

  const whatsappMessage = encodeURIComponent(
    `Hola, NOIR PARFUMS. Estoy buscando ${requestedPerfume}, pero no lo encuentro disponible en el catálogo. ¿Podrían conseguirlo para mí?`
  );

  return (
    <section className="catalog-section" id="catalogo">

      {/* ENCABEZADO DEL CATÁLOGO */}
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

      {/* BUSCADOR Y FILTROS */}
      <div className="catalog-tools">

        <div className="catalog-search">

          <svg
            className="search-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 5 5" />
          </svg>

          <input
            type="search"
            placeholder="Busca tu perfume o marca..."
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

        {/* FILTROS POR GÉNERO */}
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

      {/* RESULTADOS DEL CATÁLOGO */}
      {availablePerfumes.length > 0 ? (
        <>
          <div className="catalog-results-bar">

            <p className="catalog-results" aria-live="polite">
              {availablePerfumes.length}{" "}
              {availablePerfumes.length === 1
                ? "fragancia encontrada"
                : "fragancias encontradas"}
            </p>

            {(searchTerm || genderFilter !== "todos") && (
              <button
                type="button"
                className="catalog-reset"
                onClick={() => {
                  setSearchTerm("");
                  setGenderFilter("todos");
                }}
              >
                Limpiar filtros
              </button>
            )}

          </div>

          {/* TARJETAS DE PERFUMES */}
          <div className="catalog-grid">
            {availablePerfumes.map((perfume, index) => (
              <ProductCard
                key={perfume.id}
                perfume={perfume}
                initiallyVisible={index < 8}
                firstInResults={index === 0}
              />
            ))}
          </div>
        </>
      ) : (

        /* CATÁLOGO SIN RESULTADOS */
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
            Contactar por WhatsApp
          </a>

          <button
            type="button"
            className="empty-back-button"
            onClick={() => {
              setSearchTerm("");
              setGenderFilter("todos");
            }}
          >
            Volver al catálogo
          </button>

        </div>
      )}
    </section>
  );
}
