
export interface Perfume {
  id: string;
  name: string;
  brand: string;
  gender: "hombre" | "mujer" | "unisex";
  size: string;
  price: number;
  image: string;
  available: boolean;
  featured: boolean;
}

export const perfumes: Perfume[] = [
  {
    id: "nitro-red",
    name: "Nitro Red",
    brand: "Dumont",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/nitro_red.webp",
    available: true,
    featured: true
  },
  {
    id: "liquid-brun",
    name: "Liquid Brun",
    brand: "French Avenue",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/brun_liquid.webp",
    available: true,
    featured: true
  },
  {
    id: "club-de-nuit-intense-man",
    name: "Club de Nuit Intense Man",
    brand: "Armaf",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/club_de_nuit.webp",
    available: true,
    featured: true
  },
  {
    id: "bharara-king",
    name: "Bharara King",
    brand: "Bharara",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/bharara_king.webp",
    available: true,
    featured: false
  },
  {
    id: "odyssey-aqua",
    name: "Odyssey Aqua",
    brand: "Armaf",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/aqua_odyse.webp",
    available: true,
    featured: false
  },
  {
    id: "hawas-ice",
    name: "Hawas Ice",
    brand: "Rasasi",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/hawas_ice.webp",
    available: true,
    featured: false
  },
  {
    id: "hawas-fire",
    name: "Hawas Fire",
    brand: "Rasasi",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/hawas_fire.webp",
    available: true,
    featured: false
  },
  {
    id: "le-beau",
    name: "Le Beau",
    brand: "Jean Paul Gaultier",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/jean_paul_be_beau.webp",
    available: true,
    featured: false
  },
  {
    id: "stronger-with-you",
    name: "Stronger With You",
    brand: "Emporio Armani",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/stronguer_with_you.webp",
    available: true,
    featured: true
  },
  {
    id: "acqua-di-gio-profondo",
    name: "Acqua di Giò Profondo",
    brand: "Giorgio Armani",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/acqua_di_guio_profondo.webp",
    available: true,
    featured: false
  },
  {
    id: "supremacy-collectors-edition",
    name: "Supremacy Collector's Edition",
    brand: "Afnan",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/supremacy.webp",
    available: true,
    featured: false
  },
  {
    id: "al-amir",
    name: "Al Amir",
    brand: "Amaleen",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/amaleen.webp",
    available: true,
    featured: false
  },
  {
    id: "oud-for-glory",
    name: "Oud for Glory",
    brand: "Lattafa",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/Oud_for_glory_.webp",
    available: true,
    featured: true
  },
  {
    id: "eclaire",
    name: "Eclaire",
    brand: "Lattafa",
    gender: "mujer",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/eclaire_lataf.webp",
    available: true,
    featured: true
  },
  {
    id: "miss-dior",
    name: "Miss Dior Eau de Parfum",
    brand: "Dior",
    gender: "mujer",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/mis_dior.webp",
    available: true,
    featured: true
  },
  {
    id: "club-de-nuit-sillage",
    name: "Club de Nuit Sillage",
    brand: "Armaf",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/club_de_nuit_sillage.webp",
    available: true,
    featured: false
  },
  {
    id: "art-of-universe",
    name: "Art of Universe",
    brand: "Lattafa Pride",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/art_of_universe.webp",
    available: true,
    featured: false
  },
  {
    id: "9am-dive",
    name: "9AM Dive",
    brand: "Afnan",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/9am.webp",
    available: true,
    featured: false
  },
  {
    id: "khamrah",
    name: "Khamrah",
    brand: "Lattafa",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/khamrah.webp",
    available: true,
    featured: true
  },
  {
    id: "9pm-night-out",
    name: "9PM Night Out",
    brand: "Afnan",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/9_pm_night_out.webp",
    available: true,
    featured: false
  }
];
