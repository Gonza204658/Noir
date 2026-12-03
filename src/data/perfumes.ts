
export interface Perfume {
  id: number;
  name: string;
  brand: string;
  category: "Hombre" | "Mujer" | "Unisex";
  size: string;
  price: number;
  available: boolean;
  featured: boolean;
}

export const perfumes: Perfume[] = [
  {
    id: 1,
    name: "Sauvage",
    brand: "Dior",
    category: "Hombre",
    size: "100 ml",
    price: 0,
    available: true,
    featured: true,
  },
  {
    id: 2,
    name: "Miss Dior",
    brand: "Dior",
    category: "Mujer",
    size: "100 ml",
    price: 0,
    available: true,
    featured: true,
  },
  {
    id: 3,
    name: "1 Million",
    brand: "Paco Rabanne",
    category: "Hombre",
    size: "100 ml",
    price: 0,
    available: true,
    featured: true,
  },
  {
    id: 4,
    name: "Eros",
    brand: "Versace",
    category: "Hombre",
    size: "100 ml",
    price: 0,
    available: true,
    featured: true,
  },
  {
    id: 5,
    name: "Olympéa",
    brand: "Paco Rabanne",
    category: "Mujer",
    size: "80 ml",
    price: 0,
    available: true,
    featured: false,
  },
  {
    id: 6,
    name: "Acqua di Giò",
    brand: "Giorgio Armani",
    category: "Hombre",
    size: "100 ml",
    price: 0,
    available: true,
    featured: false,
  },
  {
    id: 7,
    name: "Le Male",
    brand: "Jean Paul Gaultier",
    category: "Hombre",
    size: "125 ml",
    price: 0,
    available: true,
    featured: false,
  },
  {
    id: 8,
    name: "Good Girl",
    brand: "Carolina Herrera",
    category: "Mujer",
    size: "80 ml",
    price: 0,
    available: true,
    featured: false,
  },
];
