
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { Perfume } from "@/data/perfumes";

const PHEROMONES_PRICE = 2000;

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

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("noir-cart");

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        setItems(
          parsedCart.map((item: CartItem) => ({
            ...item,
            withFeromones: item.withFeromones ?? false,
          }))
        );
      }
    } catch {
      localStorage.removeItem("noir-cart");
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("noir-cart", JSON.stringify(items));
    }
  }, [items, hydrated]);

  const addToCart = (perfume: Perfume, quantity: number) => {
    if (!perfume.available || quantity < 1) return;

    setItems((currentItems) => {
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
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.perfume.id === id ? { ...item, quantity } : item
      )
    );
  };

  const toggleFeromones = (id: string, selected: boolean) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.perfume.id === id
          ? { ...item, withFeromones: selected }
          : item
      )
    );
  };

  const removeFromCart = (id: string) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.perfume.id !== id)
    );
  };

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

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        isOpen,
        addToCart,
        updateQuantity,
        toggleFeromones,
        removeFromCart,
        setIsOpen,
      }}
    >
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
