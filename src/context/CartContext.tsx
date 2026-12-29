
"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  useCallback,
  type ReactNode,
} from "react";
import { PHEROMONES_PRICE } from "@/data/business";
import { perfumes, type Perfume } from "@/data/perfumes";
import { createLocalStorageStore } from "@/lib/localStorageStore";

interface CartItem {
  perfume: Perfume;
  quantity: number;
  withFeromones: boolean;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  addToCart: (perfume: Perfume, quantity: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleFeromones: (id: string, selected: boolean) => void;
  removeFromCart: (id: string) => void;
  setIsOpen: (open: boolean) => void;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPerfume(value: unknown): value is Perfume {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.brand === "string" &&
    (value.gender === "hombre" ||
      value.gender === "mujer" ||
      value.gender === "unisex") &&
    typeof value.size === "string" &&
    typeof value.price === "number" &&
    typeof value.image === "string" &&
    typeof value.available === "boolean" &&
    typeof value.featured === "boolean"
  );
}

function parseCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) {
    throw new Error("El carrito guardado no contiene una lista.");
  }

  return value.flatMap((item: unknown) => {
    if (!isRecord(item)) {
      return [];
    }

    const storedPerfume = item.perfume;
    if (
      !isPerfume(storedPerfume) ||
      typeof item.quantity !== "number" ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      (item.withFeromones !== undefined &&
        typeof item.withFeromones !== "boolean")
    ) {
      return [];
    }

    const currentPerfume = perfumes.find(
      (perfume) => perfume.id === storedPerfume.id
    );
    if (!currentPerfume) return [];

    return [{
      perfume: currentPerfume,
      quantity: item.quantity,
      withFeromones: item.withFeromones ?? false,
    }];
  });
}

const cartStore = createLocalStorageStore<CartItem[]>(
  "noir-cart",
  [],
  parseCart,
  { persistParsedSnapshot: true }
);

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot
  );
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = useCallback((perfume: Perfume, quantity: number) => {
    if (!perfume.available || quantity < 1) return;

    cartStore.update((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.perfume.id === perfume.id
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.perfume.id === perfume.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...currentItems,
        { perfume, quantity, withFeromones: false },
      ];
    });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity < 1) {
      cartStore.update((currentItems) =>
        currentItems.filter((item) => item.perfume.id !== id)
      );
      return;
    }

    cartStore.update((currentItems) =>
      currentItems.map((item) =>
        item.perfume.id === id ? { ...item, quantity } : item
      )
    );
  }, []);

  const toggleFeromones = useCallback((id: string, selected: boolean) => {
    cartStore.update((currentItems) =>
      currentItems.map((item) =>
        item.perfume.id === id
          ? { ...item, withFeromones: selected }
          : item
      )
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    cartStore.update((currentItems) =>
      currentItems.filter((item) => item.perfume.id !== id)
    );
  }, []);

  const totalItems = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () =>
      items.reduce((total, item) => {
        const perfumeTotal = item.perfume.price * item.quantity;
        const feromonesTotal = item.withFeromones
          ? PHEROMONES_PRICE * item.quantity
          : 0;

        return total + perfumeTotal + feromonesTotal;
      }, 0),
    [items]
  );

  const contextValue = useMemo(
    () => ({
        items,
        totalItems,
        totalPrice,
        isOpen,
        addToCart,
        updateQuantity,
        toggleFeromones,
        removeFromCart,
        setIsOpen,
    }),
    [
      items,
      totalItems,
      totalPrice,
      isOpen,
      addToCart,
      updateQuantity,
      toggleFeromones,
      removeFromCart,
    ]
  );

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe utilizarse dentro de CartProvider");
  }

  return context;
}
