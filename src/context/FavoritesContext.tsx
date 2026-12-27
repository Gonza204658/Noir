
"use client";

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { perfumes, type Perfume } from "@/data/perfumes";
import { createLocalStorageStore } from "@/lib/localStorageStore";

interface FavoritesContextType {
  favorites: Perfume[];
  totalFavorites: number;
  isOpen: boolean;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  setIsOpen: (open: boolean) => void;
}

const FavoritesContext = createContext<
  FavoritesContextType | undefined
>(undefined);

const STORAGE_KEY = "noir-favorites";
const favoritesStore = createLocalStorageStore<string[]>(
  STORAGE_KEY,
  [],
  (value) => {
    if (!Array.isArray(value)) {
      throw new Error("Los favoritos guardados no contienen una lista.");
    }

    return [...new Set(
      value.filter((id): id is string => typeof id === "string")
    )];
  }
);

export function FavoritesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const favoriteIds = useSyncExternalStore(
    favoritesStore.subscribe,
    favoritesStore.getSnapshot,
    favoritesStore.getServerSnapshot
  );
  const [isOpen, setIsOpen] = useState(false);

  const favorites = favoriteIds
    .map((id) => perfumes.find((perfume) => perfume.id === id))
    .filter((perfume): perfume is Perfume => Boolean(perfume));

  const isFavorite = (id: string) => {
    return favoriteIds.includes(id);
  };

  const toggleFavorite = (id: string) => {
    favoritesStore.update((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id]
    );
  };

  const removeFavorite = (id: string) => {
    favoritesStore.update((current) =>
      current.filter((favoriteId) => favoriteId !== id)
    );
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        totalFavorites: favorites.length,
        isOpen,
        isFavorite,
        toggleFavorite,
        removeFavorite,
        setIsOpen,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      "useFavorites debe utilizarse dentro de FavoritesProvider"
    );
  }

  return context;
}
