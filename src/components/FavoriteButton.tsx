
"use client";

import { useFavorites } from "@/context/FavoritesContext";

interface FavoriteButtonProps {
  perfumeId: string;
}

export default function FavoriteButton({
  perfumeId,
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const active = isFavorite(perfumeId);

  return (
    <button
      type="button"
      className={`favorite-button ${active ? "active" : ""}`}
      onClick={() => toggleFavorite(perfumeId)}
      aria-label={
        active
          ? "Eliminar de favoritos"
          : "Agregar a favoritos"
      }
      aria-pressed={active}
      title={active ? "Eliminar de favoritos" : "Guardar favorito"}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
      </svg>
    </button>
  );
}
