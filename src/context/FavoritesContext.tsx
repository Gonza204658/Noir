
"use client";

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  useMemo,
  useCallback,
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

  const favorites = useMemo(
    () =>
      favoriteIds
        .map((id) => perfumes.find((perfume) => perfume.id === id))
        .filter((perfume): perfume is Perfume => Boolean(perfume)),
    [favoriteIds]
  );

  const isFavorite = useCallback(
    (id: string) => favoriteIds.includes(id),
    [favoriteIds]
  );

  const toggleFavorite = useCallback((id: string) => {
    favoritesStore.update((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id]
    );
  }, []);

  const removeFavorite = useCallback((id: string) => {
    favoritesStore.update((current) =>
      current.filter((favoriteId) => favoriteId !== id)
    );
  }, []);

  const contextValue = useMemo(
    () => ({
        favorites,
        totalFavorites: favorites.length,
        isOpen,
        isFavorite,
        toggleFavorite,
        removeFavorite,
        setIsOpen,
    }),
    [
      favorites,
      isOpen,
      isFavorite,
      toggleFavorite,
      removeFavorite,
    ]
  );

  return (
    <FavoritesContext.Provider value={contextValue}>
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
