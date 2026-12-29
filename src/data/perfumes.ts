
import type { AromaticProfile } from "./aromaticProfiles";
import { olfactoryDetails } from "./olfactoryDetails";

export type PerfumeIntensity = "suave" | "moderado" | "intenso";
export type PerfumeMoment = "dia" | "noche" | "ambos";
export type PerfumeOccasion =
  | "uso-diario"
  | "trabajo"
  | "universidad"
  | "citas"
  | "fiestas"
  | "eventos-especiales"
  | "deporte";
export type PerfumeClimate = "calido" | "frio" | "templado" | "versatil";

export interface PerfumeNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface PerfumeOlfactoryDetails {
  shortDescription: string;
  description: string;
  aromaticProfiles: AromaticProfile[];
  intensity?: PerfumeIntensity;
  moment: PerfumeMoment;
  occasions: PerfumeOccasion[];
  climate: PerfumeClimate;
  notes: PerfumeNotes;
  sources: string[];
}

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
  olfactoryDetails?: PerfumeOlfactoryDetails;
}

const perfumeCatalog: Perfume[] = [
  {
    id: "nitro-red",
    name: "Nitro Red",
    brand: "Dumont",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/nitro_red.webp",
    available: true,
    featured: true,
    olfactoryDetails: {
      shortDescription:
        "Aroma frutal y refrescante con un toque dulce y moderno.",
      description:
        "Una fragancia con carácter moderno que combina una apertura fresca y frutal con un fondo dulce y envolvente.",
      aromaticProfiles: ["frutal", "dulce", "fresco"],
      moment: "ambos",
      occasions: ["uso-diario", "citas", "fiestas"],
      climate: "versatil",
      notes: {
        top: [],
        heart: [],
        base: [],
      },
      sources: [],
    }
  },
  {
    id: "liquid-brun",
    name: "Liquid Brun",
    brand: "French Avenue",
    gender: "unisex",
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
    id: "odyssey-go-mango",
    name: "Odyssey Go Mango",
    brand: "Armaf",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/odyssey_go_mango.webp",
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
  },
  {
    id: "amber-oud",
    name: "Amber Oud",
    brand: "Al Haramain",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/amber_oud.webp",
    available: true,
    featured: false
  },
  {
    id: "jean-paul-elixir",
    name: "Le Male Elixir",
    brand: "Jean Paul Gaultier",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/jean_paul_elixir.webp",
    available: true,
    featured: false
  },
  {
    id: "dorsay",
    name: "D'Orsay",
    brand: "Ésika",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/dorsay.webp",
    available: true,
    featured: false
  },
  {
    id: "lapidus",
    name: "Lapidus Pour Homme",
    brand: "Ted Lapidus",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/lapidus.webp",
    available: true,
    featured: false
  },
  {
    id: "lucky-1-million",
    name: "1 Million Lucky",
    brand: "Paco Rabanne",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/lucky_1_million.webp",
    available: true,
    featured: false
  },
  {
    id: "sauvage",
    name: "Sauvage",
    brand: "Dior",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/sauvage.webp",
    available: true,
    featured: false
  },
  {
    id: "valentino-donna",
    name: "Valentino Donna Born in Roma",
    brand: "Valentino",
    gender: "mujer",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/valentino_donna.webp",
    available: true,
    featured: false
  },
  {
    id: "la-bomba",
    name: "La Bomba",
    brand: "Carolina Herrera",
    gender: "mujer",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/la_bomba.webp",
    available: true,
    featured: false
  },
  {
    id: "yum-boujee",
    name: "Yum Boujee Marshmallow",
    brand: "Kayali",
    gender: "mujer",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/yum_boujee.webp",
    available: true,
    featured: false
  },
  {
    id: "invictus",
    name: "Invictus",
    brand: "Paco Rabanne",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/invictus.webp",
    available: true,
    featured: false
  },
  {
    id: "273-beverly-hills",
    name: "273 Rodeo Drive",
    brand: "Fred Hayman",
    gender: "mujer",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/273_beverly_hills.webp",
    available: true,
    featured: false
  },
  {
    id: "9am-femme",
    name: "9AM Femme",
    brand: "Afnan",
    gender: "mujer",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/9am_femme.webp",
    available: true,
    featured: false
  },
  {
    id: "valentino-uomo-born-in-roma",
    name: "Valentino Uomo Born in Roma",
    brand: "Valentino",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/valentino_uomo_born_in_roma.webp",
    available: true,
    featured: false
  },
  {
    id: "arabians-tonka",
    name: "Arabians Tonka",
    brand: "Montale",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/arabians_tonka.webp",
    available: true,
    featured: false
  },
  {
    id: "le-beau-paradise-garden",
    name: "Le Beau Paradise Garden",
    brand: "Jean Paul Gaultier",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/le_beau_paradise_garden.webp",
    available: true,
    featured: false
  },
  {
    id: "baccarat-rouge-540",
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/baccarat_rouge_540.webp",
    available: true,
    featured: false
  },
  {
    id: "versace-eros",
    name: "Eros",
    brand: "Versace",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/versace_eros.webp",
    available: true,
    featured: false
  },
  {
    id: "thank-u-next",
    name: "Thank U, Next",
    brand: "Ariana Grande",
    gender: "mujer",
    size: "30 ml",
    price: 16000,
    image: "/imagenes/perfumes/thank_u_next.webp",
    available: true,
    featured: false
  },
  {
    id: "ombre-nomade",
    name: "Ombre Nomade",
    brand: "Louis Vuitton",
    gender: "unisex",
    size: "30 ml",
    price: 17000,
    image: "/imagenes/perfumes/ombre_nomade.webp",
    available: true,
    featured: false
  },
  {
    id: "al-qiam-silver",
    name: "Al Qiam Silver",
    brand: "Lattafa Pride",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/al_qiam_silver.webp",
    available: true,
    featured: false
  },
  {
    id: "qaed-al-fursan",
    name: "Qaed Al Fursan",
    brand: "Lattafa",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/qaed_al_fursan.webp",
    available: true,
    featured: false
  },
  {
    id: "asad-bourbon",
    name: "Asad Bourbon",
    brand: "Lattafa",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/Asad-Bourbon.webp",
    available: true,
    featured: false
  },
  {
    id: "hawas-elixir",
    name: "Hawas Elixir",
    brand: "Rasasi",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/hawas_elixir.webp",
    available: true,
    featured: false
  },
  {
    id: "creed-aventus",
    name: "Aventus",
    brand: "Creed",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/creed_aventus.webp",
    available: true,
    featured: false
  },
  {
    id: "althair",
    name: "Althaïr",
    brand: "Parfums de Marly",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/althair.webp",
    available: true,
    featured: false
  },
  {
    id: "lacoste-red",
    name: "Lacoste Red",
    brand: "Lacoste",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/lacoste_red.webp",
    available: true,
    featured: false
  },
  {
    id: "erba-pura",
    name: "Erba Pura",
    brand: "Xerjoff",
    gender: "unisex",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/erba_pura.webp",
    available: true,
    featured: false
  },
  {
    id: "odyssey-mandarin-sky",
    name: "Odyssey Mandarin Sky",
    brand: "Armaf",
    gender: "hombre",
    size: "30 ml",
    price: 15000,
    image: "/imagenes/perfumes/odyssey_mandarin_sky.webp",
    available: true,
    featured: false
  }
];

export const perfumes: Perfume[] = perfumeCatalog.map((perfume) => ({
  ...perfume,
  olfactoryDetails:
    olfactoryDetails[perfume.id as keyof typeof olfactoryDetails],
}));
