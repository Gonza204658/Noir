export type AromaticProfile =
  | "fresco"
  | "citrico"
  | "dulce"
  | "frutal"
  | "amaderado"
  | "floral"
  | "acuatico"
  | "especiado"
  | "ambarado"
  | "aromatico"
  | "gourmand";

export interface AromaticProfileDefinition {
  id: AromaticProfile;
  name: string;
  background: string;
  text: string;
  description: string;
}

export const aromaticProfiles: Record<
  AromaticProfile,
  AromaticProfileDefinition
> = {
  fresco: {
    id: "fresco",
    name: "Fresco",
    background: "#17382F",
    text: "#82C9AD",
    description: "Aromas limpios, ligeros y renovadores.",
  },
  citrico: {
    id: "citrico",
    name: "Cítrico",
    background: "#40391B",
    text: "#E5D271",
    description: "Notas luminosas de cáscaras y frutos cítricos.",
  },
  dulce: {
    id: "dulce",
    name: "Dulce",
    background: "#452538",
    text: "#E8A1C2",
    description: "Aromas suaves con matices dulces y envolventes.",
  },
  frutal: {
    id: "frutal",
    name: "Frutal",
    background: "#482D1D",
    text: "#F0AA75",
    description: "Matices jugosos y coloridos inspirados en frutas.",
  },
  amaderado: {
    id: "amaderado",
    name: "Amaderado",
    background: "#382B22",
    text: "#CCAB87",
    description: "Aromas cálidos, secos y profundos de madera.",
  },
  floral: {
    id: "floral",
    name: "Floral",
    background: "#392A4A",
    text: "#C8A7EA",
    description: "Notas florales elegantes y expresivas.",
  },
  acuatico: {
    id: "acuatico",
    name: "Acuático",
    background: "#203A50",
    text: "#8AC9F4",
    description: "Aromas marinos, transparentes y refrescantes.",
  },
  especiado: {
    id: "especiado",
    name: "Especiado",
    background: "#492823",
    text: "#ED927A",
    description: "Especias cálidas con carácter y energía.",
  },
  ambarado: {
    id: "ambarado",
    name: "Ambarado",
    background: "#43321D",
    text: "#E4B870",
    description: "Resinas cálidas y envolventes con gran presencia.",
  },
  aromatico: {
    id: "aromatico",
    name: "Aromático",
    background: "#2C3823",
    text: "#A6C58B",
    description: "Hierbas y notas verdes con sensación natural.",
  },
  gourmand: {
    id: "gourmand",
    name: "Gourmand",
    background: "#422D26",
    text: "#D7AD98",
    description: "Acordes apetitosos inspirados en postres y alimentos.",
  },
};
