import type { AromaticProfile } from "./aromaticProfiles";
import type {
  PerfumeClimate,
  PerfumeMoment,
  PerfumeOccasion,
  PerfumeOlfactoryDetails,
} from "./perfumes";

export type OlfactoryPerfumeId =
  | "nitro-red" | "liquid-brun" | "club-de-nuit-intense-man"
  | "bharara-king" | "odyssey-go-mango" | "odyssey-aqua"
  | "hawas-ice" | "hawas-fire" | "le-beau"
  | "stronger-with-you" | "acqua-di-gio-profondo"
  | "supremacy-collectors-edition" | "oud-for-glory" | "eclaire"
  | "miss-dior" | "club-de-nuit-sillage" | "art-of-universe"
  | "9am-dive" | "khamrah" | "9pm-night-out" | "amber-oud"
  | "jean-paul-elixir" | "dorsay" | "lapidus" | "lucky-1-million"
  | "sauvage" | "valentino-donna" | "la-bomba" | "yum-boujee"
  | "invictus" | "273-beverly-hills" | "9am-femme"
  | "valentino-uomo-born-in-roma" | "arabians-tonka"
  | "le-beau-paradise-garden" | "baccarat-rouge-540"
  | "versace-eros" | "thank-u-next" | "ombre-nomade"
  | "al-qiam-silver" | "qaed-al-fursan" | "asad-bourbon"
  | "hawas-elixir" | "creed-aventus" | "althair" | "lacoste-red"
  | "erba-pura" | "odyssey-mandarin-sky";

interface DetailInput {
  profiles: AromaticProfile[];
  short: string;
  description: string;
  top: string[];
  heart: string[];
  base: string[];
  moment: PerfumeMoment;
  occasions: PerfumeOccasion[];
  climate: PerfumeClimate;
  sources: string[];
}

function detail(input: DetailInput): PerfumeOlfactoryDetails {
  return {
    shortDescription: input.short,
    description: input.description,
    aromaticProfiles: input.profiles,
    moment: input.moment,
    occasions: input.occasions,
    climate: input.climate,
    notes: { top: input.top, heart: input.heart, base: input.base },
    sources: input.sources,
  };
}

export const olfactoryDetails = {
  "nitro-red": detail({
    profiles: ["frutal","dulce","fresco"], short: "Frutal y refrescante con un toque dulce y moderno.",
    description: "Jugoso y juvenil: sandía y manzana se apoyan en bergamota y lavanda, con un fondo cálido de ámbar y maderas.",
    top: ["Sandía","Manzana","Bergamota"], heart: ["Lavanda"], base: ["Ámbar","Maderas"],
    moment: "ambos", occasions: ["uso-diario","citas","fiestas"], climate: "versatil",
    sources: ["Dumont Paris - sitio oficial","Fragrantica"],
  }),
  "liquid-brun": detail({
    profiles: ["dulce","especiado","amaderado"], short: "Cálido, especiado y envolvente.",
    description: "Una composición dulce y elegante marcada por vainilla bourbon, canela, cardamomo y praliné.",
    top: ["Canela","Cardamomo"], heart: ["Praliné"], base: ["Vainilla bourbon"],
    moment: "noche", occasions: ["citas","eventos-especiales"], climate: "frio",
    sources: ["French Avenue - sitio oficial","Fragrantica"],
  }),
  "club-de-nuit-intense-man": detail({
    profiles: ["citrico","amaderado","frutal"], short: "Cítrico de carácter con fondo ahumado.",
    description: "Limon y piña introducen un corazón frutal sobre abedul y almizcle, con una impresión amaderada y ahumada.",
    top: ["Limón","Piña","Manzana","Bergamota"], heart: ["Abedul","Jazmín","Rosa"], base: ["Almizcle","Ámbar","Pachulí","Vainilla"],
    moment: "ambos", occasions: ["trabajo","eventos-especiales","citas"], climate: "versatil",
    sources: ["Armaf - sitio oficial","Fragrantica"],
  }),
  "bharara-king": detail({
    profiles: ["frutal","citrico","dulce"], short: "Alegre, tropical y luminoso.",
    description: "Combinación brillante de naranja, limón y bergamota con frutas dulces, vainilla y ámbar.",
    top: ["Naranja","Limón","Bergamota"], heart: ["Frutas"], base: ["Vainilla","Ámbar"],
    moment: "ambos", occasions: ["uso-diario","fiestas","citas"], climate: "calido",
    sources: ["Bharara - sitio oficial","Fragrantica"],
  }),
  "odyssey-go-mango": detail({
    profiles: ["frutal","dulce","gourmand"], short: "Tropical, jugoso y cremoso.",
    description: "Mango y cítricos dan paso a vainilla y haba tonka, formando un perfil tropical con textura cremosa.",
    top: ["Mango","Jengibre","Limón"], heart: ["Frutas tropicales"], base: ["Vainilla","Haba tonka"],
    moment: "dia", occasions: ["uso-diario","universidad","fiestas"], climate: "calido",
    sources: ["Armaf - sitio oficial","Fragrantica"],
  }),
  "odyssey-aqua": detail({
    profiles: ["fresco","citrico","aromatico"], short: "Refrescante, herbal y limpio.",
    description: "Toronja y naranja se combinan con menta, lavanda y ciprés en una fragancia clara y activa.",
    top: ["Toronja","Naranja","Mandarina"], heart: ["Menta","Lavanda"], base: ["Ciprés","Maderas"],
    moment: "dia", occasions: ["trabajo","universidad","uso-diario"], climate: "calido",
    sources: ["Armaf - sitio oficial","Fragrantica"],
  }),
  "hawas-ice": detail({
    profiles: ["fresco","frutal","acuatico"], short: "Frescura frutal con acorde marino.",
    description: "Manzana y cítricos rodean una nota jugosa de ciruela y acordes marinos sobre un fondo almizclado.",
    top: ["Manzana","Limón","Bergamota"], heart: ["Ciruela","Notas acuáticas"], base: ["Almizcle"],
    moment: "dia", occasions: ["uso-diario","universidad","deporte"], climate: "calido",
    sources: ["Rasasi - sitio oficial","Fragrantica"],
  }),
  "hawas-fire": detail({
    profiles: ["acuatico","ambarado","aromatico"], short: "Marino y moderno con calidez mineral.",
    description: "Salvia y jazmín acompañan acordes marinos y un fondo cálido de ámbar mineral.",
    top: ["Notas marinas","Notas frescas"], heart: ["Salvia","Jazmín"], base: ["Ámbar mineral","Maderas"],
    moment: "ambos", occasions: ["uso-diario","citas","fiestas"], climate: "versatil",
    sources: ["Rasasi - sitio oficial","Fragrantica"],
  }),
  "le-beau": detail({
    profiles: ["fresco","dulce","amaderado"], short: "Tropical, cremoso y seductor.",
    description: "Bergamota y coco forman una salida luminosa sobre haba tonka. Referencia EDT; la variante exacta debe confirmarse.",
    top: ["Bergamota"], heart: ["Coco"], base: ["Haba tonka"],
    moment: "ambos", occasions: ["citas","uso-diario","fiestas"], climate: "calido",
    sources: ["Jean Paul Gaultier - sitio oficial","Fragrantica","Versión: pendiente de confirmar"],
  }),
  "stronger-with-you": detail({
    profiles: ["dulce","especiado","gourmand"], short: "Cálido, dulce y acogedor.",
    description: "Cardamomo y pimienta rosa introducen castaña y vainilla en una composición cálida, orientativa según la referencia original EDT.",
    top: ["Cardamomo","Pimienta rosa","Menta"], heart: ["Castaña","Canela","Salvia"], base: ["Vainilla","Haba tonka","Ámbar","Cedro"],
    moment: "noche", occasions: ["citas","eventos-especiales","uso-diario"], climate: "frio",
    sources: ["Giorgio Armani - sitio oficial","Fragrantica","Referencia EDT"],
  }),
  "acqua-di-gio-profondo": detail({
    profiles: ["acuatico","fresco","aromatico"], short: "Marino, limpio y mineral.",
    description: "Acordes marinos y mandarina verde se enlazan con romero y maderas en una composición EDP refrescante.",
    top: ["Mandarina verde","Bergamota"], heart: ["Romero","Notas marinas","Almizcle"], base: ["Pachulí","Cedro","Ámbar"],
    moment: "dia", occasions: ["trabajo","uso-diario","universidad"], climate: "calido",
    sources: ["Giorgio Armani - sitio oficial","Fragrantica","Referencia EDP"],
  }),
  "supremacy-collectors-edition": detail({
    profiles: ["frutal","amaderado","fresco"], short: "Frutal elegante con fondo de musgo.",
    description: "Piña, bergamota y manzana frescas se apoyan en abedil y musgo.",
    top: ["Piña","Bergamota","Manzana"], heart: ["Abedul","Ambroxan"], base: ["Musgo","Maderas","Ámbar"],
    moment: "ambos", occasions: ["trabajo","eventos-especiales","citas"], climate: "versatil",
    sources: ["Afnan - sitio oficial","Fragrantica"],
  }),
  "oud-for-glory": detail({
    profiles: ["amaderado","especiado","ambarado"], short: "Oscuro, profundo y sofisticado.",
    description: "Oud y especias cálidas se combinan con lavanda y pachulí en un perfil intenso y profundo.",
    top: ["Azafrán","Nuez moscada","Lavanda"], heart: ["Oud","Notas amaderadas"], base: ["Pachulí","Oud"],
    moment: "noche", occasions: ["eventos-especiales","citas","fiestas"], climate: "frio",
    sources: ["Lattafa - sitio oficial","Fragrantica"],
  }),
  "eclaire": detail({
    profiles: ["dulce","gourmand","floral"], short: "Cremoso, goloso y femenino.",
    description: "Caramelo y leche sobre miel, vainilla y flores blancas forman un dulce envolvente.",
    top: ["Caramelo","Leche","Azúcar"], heart: ["Miel","Flores blancas"], base: ["Vainilla","Maderas"],
    moment: "ambos", occasions: ["citas","uso-diario","fiestas"], climate: "frio",
    sources: ["Lattafa - sitio oficial","Fragrantica"],
  }),
  "miss-dior": detail({
    profiles: ["floral","dulce","amaderado"], short: "Floral romántico y delicado.",
    description: "Rosa centifolia con vainilla, haba tonka y sándalo. La versión exacta debe confirmarse.",
    top: ["Rosa","Mandarina"], heart: ["Rosa centifolia","Notas florales"], base: ["Vainilla","Haba tonka","Sándalo"],
    moment: "ambos", occasions: ["citas","eventos-especiales","trabajo"], climate: "templado",
    sources: ["Dior - sitio oficial","Fragrantica","Versión: pendiente de confirmar"],
  }),
  "club-de-nuit-sillage": detail({
    profiles: ["citrico","fresco","amaderado"], short: "Fresco, limpio y elegante.",
    description: "Bergamota, limón y jengibre se funden con violeta, cedro y almizcle.",
    top: ["Bergamota","Limón","Jengibre"], heart: ["Violeta","Jazmín","Rosa"], base: ["Cedro","Almizcle","Ambroxan"],
    moment: "dia", occasions: ["trabajo","universidad","eventos-especiales"], climate: "versatil",
    sources: ["Armaf - sitio oficial","Fragrantica"],
  }),
  "art-of-universe": detail({
    profiles: ["fresco","citrico","frutal"], short: "Luminoso, cítrico y refrescante.",
    description: "Bergamota y mandarina se acompañan de jengibre, menta, pera y flor de azahar.",
    top: ["Bergamota","Mandarina","Jengibre"], heart: ["Menta","Pera","Flor de azahar"], base: ["Maderas","Almizcle"],
    moment: "dia", occasions: ["trabajo","universidad","uso-diario"], climate: "calido",
    sources: ["Lattafa Pride - información comercial","Fragrantica"],
  }),
  "9am-dive": detail({
    profiles: ["fresco","acuatico","citrico"], short: "Vibrante, juvenil y refrescante.",
    description: "Limón, menta y manzana forman una apertura viva con jengibre y cedro.",
    top: ["Limón","Menta","Manzana"], heart: ["Jengibre","Notas acuáticas"], base: ["Cedro","Almizcle"],
    moment: "dia", occasions: ["universidad","uso-diario","deporte"], climate: "calido",
    sources: ["Afnan - sitio oficial","Fragrantica"],
  }),
  "khamrah": detail({
    profiles: ["dulce","gourmand","especiado"], short: "Goloso, cálido y especiado.",
    description: "Canela y nuez moscada rodean dátiles y praliné sobre un fondo dulce de vainilla.",
    top: ["Canela","Nuez moscada","Bergamota"], heart: ["Dátiles","Praliné","Guisantes"], base: ["Vainilla","Haba tonka","Benjuí","Maderas"],
    moment: "noche", occasions: ["citas","fiestas","eventos-especiales"], climate: "frio",
    sources: ["Lattafa - sitio oficial","Fragrantica"],
  }),
  "9pm-night-out": detail({
    profiles: ["dulce","especiado","amaderado"], short: "Cálido, dulce y atrevido.",
    description: "Pitaya y coñac introducen manzana y cardamomo, con caramelo y haba tonka.",
    top: ["Pitaya","Conñac","Manzana"], heart: ["Cardamomo","Notas dulces"], base: ["Caramelo","Haba tonka","Ámbar"],
    moment: "noche", occasions: ["fiestas","citas","uso-diario"], climate: "frio",
    sources: ["Afnan - sitio oficial","Fragrantica"],
  }),
  "amber-oud": detail({
    profiles: ["amaderado","ambarado","especiado"], short: "Ambarado y especiado; la edición puede cambiar.",
    description: "La referencia original combina cedro, romero, bergamota, especias y ámbar. Gold Edition puede resultar más frutal y dulce; confirmar el frasco.",
    top: ["Cedro","Bergamota","Romero"], heart: ["Especias","Oud"], base: ["Ámbar","Maderas"],
    moment: "noche", occasions: ["eventos-especiales","citas"], climate: "templado",
    sources: ["Al Haramain - sitio oficial","Fragrantica","Edición: pendiente de confirmar"],
  }),
  "jean-paul-elixir": detail({
    profiles: ["dulce","ambarado","aromatico"], short: "Envolvente, dulce y seductor.",
    description: "Lavanda y menta rodean benjuí, haba tonka y matices cálidos de miel y tabaco.",
    top: ["Lavanda","Menta"], heart: ["Benjuí","Haba tonka"], base: ["Miel","Tabaco","Vainilla"],
    moment: "noche", occasions: ["citas","fiestas","eventos-especiales"], climate: "frio",
    sources: ["Jean Paul Gaultier - sitio oficial","Fragrantica","Referencia Elixir"],
  }),
  "dorsay": detail({
    profiles: ["aromatico","amaderado","fresco"], short: "Clásico, herbal y elegante.",
    description: "Hierbas, bergamota y lavanda se apoyan en verbena, roble y vetiver.",
    top: ["Bergamota","Lavanda","Verbena"], heart: ["Hierbas aromáticas"], base: ["Roble","Vetiver","Maderas"],
    moment: "dia", occasions: ["trabajo","universidad","eventos-especiales"], climate: "versatil",
    sources: ["Ésika - información comercial","Fragrantica","Versión original: pendiente de confirmar"],
  }),
  "lapidus": detail({
    profiles: ["especiado","amaderado","dulce"], short: "Cálido, clásico y de carácter.",
    description: "Piña y miel se presentan con especias sobre sándalo y pachulí.",
    top: ["Piña","Limón"], heart: ["Miel","Especias"], base: ["Sándalo","Pachulí","Ámbar"],
    moment: "noche", occasions: ["eventos-especiales","trabajo","citas"], climate: "templado",
    sources: ["Ted Lapidus - información comercial","Fragrantica"],
  }),
  "lucky-1-million": detail({
    profiles: ["dulce","gourmand","amaderado"], short: "Dulce, tostado y sofisticado.",
    description: "Ciruela y avellana tostada dan paso a miel, cedro y pachulí.",
    top: ["Ciruela","Arándano","Toronja"], heart: ["Avellana","Miel","Notas dulces","Jazmín"], base: ["Cedro","Pachulí","Vainilla","Ámbar"],
    moment: "ambos", occasions: ["citas","uso-diario","fiestas"], climate: "templado",
    sources: ["Rabanne - sitio oficial","Fragrantica"],
  }),
  "sauvage": detail({
    profiles: ["fresco","citrico","especiado"], short: "Fresco, especiado y versátil.",
    description: "Bergamota y pimienta se encuentran con ambroxan. La referencia comercial indicada es EDT; confirmar la variante exacta.",
    top: ["Bergamota","Citrus"], heart: ["Pimienta","Lavanda","Anís"], base: ["Ambroxan","Cedro","Pachulí"],
    moment: "ambos", occasions: ["trabajo","uso-diario","universidad"], climate: "versatil",
    sources: ["Dior - sitio oficial","Fragrantica","Referencia EDT pendiente de confirmar"],
  }),
  "valentino-donna": detail({
    profiles: ["floral","dulce","ambarado"], short: "Floral moderno, femenino y elegante.",
    description: "Jazmín y vainilla crean un acorde femenino sobre cashmeran. Referencia EDP.",
    top: ["Bergamota"], heart: ["Jazmín","Rosa"], base: ["Vainilla","Cashmeran","Patchouli"],
    moment: "ambos", occasions: ["citas","eventos-especiales","trabajo"], climate: "templado",
    sources: ["Valentino Beauty - sitio oficial","Fragrantica","Referencia EDP"],
  }),
  "la-bomba": detail({
    profiles: ["floral","frutal","dulce"], short: "Tropical, luminoso y femenino.",
    description: "Pitaya y peonía se mezclan con frangipani rojo y vainilla.",
    top: ["Pitaya","Notas frutales"], heart: ["Peonía","Frangipani rojo"], base: ["Vainilla","Almizcle"],
    moment: "ambos", occasions: ["uso-diario","fiestas","eventos-especiales"], climate: "calido",
    sources: ["Carolina Herrera - sitio oficial","Fragrantica"],
  }),
  "yum-boujee": detail({
    profiles: ["dulce","gourmand","frutal"], short: "Cremoso, frutal y goloso.",
    description: "Fresa y malvavisco se suavizan con coco, fresia y vainilla.",
    top: ["Fresa","Frambuesa"], heart: ["Malvavisco","Coco","Fresia"], base: ["Vainilla","Almizcle"],
    moment: "ambos", occasions: ["citas","uso-diario","fiestas"], climate: "templado",
    sources: ["Kayali - sitio oficial","Fragrantica"],
  }),
  "invictus": detail({
    profiles: ["fresco","acuatico","citrico"], short: "Deportivo, fresco y dinámico.",
    description: "Toronja y acordes marinos se apoyan en maderas y ámbar gris. Referencia EDT.",
    top: ["Toronja","Notas marinas","Mandarina"], heart: ["Hojas de laurel","Jazmín"], base: ["Ámbar gris","Haya","Madera de gaiac","Pachulí"],
    moment: "dia", occasions: ["universidad","deporte","uso-diario"], climate: "calido",
    sources: ["Rabanne - sitio oficial","Fragrantica","Referencia EDT"],
  }),
  "273-beverly-hills": detail({
    profiles: ["floral","especiado","frutal"], short: "Floral clásico y sofisticado.",
    description: "Gardenia, jazmín y nardo con durazno, ciruela y sándalo.",
    top: ["Durazno","Ciruela","Notas cítricas"], heart: ["Gardenia","Jazmín","Nardo"], base: ["Sándalo","Almizcle","Ámbar"],
    moment: "ambos", occasions: ["eventos-especiales","trabajo","citas"], climate: "templado",
    sources: ["Fred Hayman - información comercial","Fragrantica"],
  }),
  "9am-femme": detail({
    profiles: ["citrico","frutal","fresco"], short: "Alegre, luminoso y femenino.",
    description: "Mandarina, toronja y bergamota introducen frambuesa y almizcle.",
    top: ["Mandarina","Toronja","Bergamota"], heart: ["Frambuesa","Notas florales"], base: ["Almizcle","Maderas"],
    moment: "dia", occasions: ["trabajo","universidad","uso-diario"], climate: "calido",
    sources: ["Afnan - sitio oficial","Fragrantica"],
  }),
  "valentino-uomo-born-in-roma": detail({
    profiles: ["amaderado","aromatico","fresco"], short: "Modernidad elegante con veta verde.",
    description: "Violeta y salvia se combinan con jengibre, vetiver ahumado y una nota salina. Referencia EDT.",
    top: ["Mineral","Salvia","Ginger"], heart: ["Hojas de violeta","Especias"], base: ["Vetiver","Maderas ahumadas"],
    moment: "ambos", occasions: ["citas","trabajo","eventos-especiales"], climate: "templado",
    sources: ["Valentino Beauty - sitio oficial","Fragrantica","Referencia EDT"],
  }),
  "arabians-tonka": detail({
    profiles: ["dulce","ambarado","amaderado"], short: "Exótico, dulce y envolvente.",
    description: "Azafrán y rosa se extienden sobre oud, azúcar morena, ámbar y haba tonka.",
    top: ["Azafrán","Notas especiadas"], heart: ["Rosa","Oud"], base: ["Azúcar morena","Ámbar","Haba tonka"],
    moment: "noche", occasions: ["eventos-especiales","citas","fiestas"], climate: "frio",
    sources: ["Montale - sitio oficial","Fragrantica"],
  }),
  "le-beau-paradise-garden": detail({
    profiles: ["fresco","acuatico","amaderado"], short: "Tropical, verde y refrescante.",
    description: "Higo verde y agua de coco con menta, jengibre y sándalo.",
    top: ["Higo verde","Menta","Gengibre"], heart: ["Agua de coco","Notas verdes"], base: ["Sándalo","Maderas"],
    moment: "dia", occasions: ["uso-diario","universidad","fiestas"], climate: "calido",
    sources: ["Jean Paul Gaultier - sitio oficial","Fragrantica"],
  }),
  "baccarat-rouge-540": detail({
    profiles: ["ambarado","dulce","amaderado"], short: "Luminoso, sofisticado y ambarado.",
    description: "Jazmín y azafrán se funden con acordes ambarados y maderas secas. Referencia EDP.",
    top: ["Azafrán","Jazmín"], heart: ["Ámbar","Cedro"], base: ["Ambroxan","Resina","Maderas secas"],
    moment: "ambos", occasions: ["citas","eventos-especiales","fiestas"], climate: "templado",
    sources: ["Maison Francis Kurkdjian - sitio oficial","Fragrantica","Referencia EDP"],
  }),
  "versace-eros": detail({
    profiles: ["dulce","fresco","aromatico"], short: "Fresco al inicio y dulce en el fondo.",
    description: "Menta, limón y manzana verde se apoyan en vainilla y haba tonka. Referencia EDT.",
    top: ["Menta","Limón","Manzana verde"], heart: ["Notas verdes","Geranio"], base: ["Vainilla","Haba tonka","Cedro","Ámbar"],
    moment: "noche", occasions: ["fiestas","citas","uso-diario"], climate: "templado",
    sources: ["Versace - sitio oficial","Fragrantica","Referencia EDT"],
  }),
  "thank-u-next": detail({
    profiles: ["dulce","frutal","gourmand"], short: "Juvenil, cremoso y dulce.",
    description: "Pera y frambuesa se combinan con coco, rosa y macarons.",
    top: ["Pera","Frambuesa"], heart: ["Coco","Rosa"], base: ["Macarons","Almizcle","Vainilla"],
    moment: "ambos", occasions: ["uso-diario","citas","fiestas"], climate: "templado",
    sources: ["Ariana Grande Fragrances - sitio oficial","Fragrantica"],
  }),
  "ombre-nomade": detail({
    profiles: ["amaderado","ambarado","especiado"], short: "Oscuro, ahumado y sofisticado.",
    description: "Oud y benjuí se envuelven con frambuesa, cuero y matices ahumados.",
    top: ["Notas orientales","Especias"], heart: ["Oud","Benjuí","Frambuesa"], base: ["Cuero","Notas ahumadas","Ambar gris"],
    moment: "noche", occasions: ["eventos-especiales","citas","fiestas"], climate: "frio",
    sources: ["Louis Vuitton - sitio oficial","Fragrantica"],
  }),
  "al-qiam-silver": detail({
    profiles: ["citrico","fresco","amaderado"], short: "Limpio, moderno y refrescante.",
    description: "Toronja y jengibre descansan sobre ambroxan, sándalo y vetiver.",
    top: ["Toronja","Jengibre"], heart: ["Ambroxan"], base: ["Sándalo","Vetiver","Maderas"],
    moment: "dia", occasions: ["trabajo","uso-diario","universidad"], climate: "calido",
    sources: ["Lattafa Pride - sitio oficial","Fragrantica"],
  }),
  "qaed-al-fursan": detail({
    profiles: ["frutal","dulce","amaderado"], short: "Tropical con fondo cálido.",
    description: "Piña y azafrán se combinan con jazmín, oud, cedro y ámbar.",
    top: ["Piña","Azafrán"], heart: ["Jazmín","Oud"], base: ["Cedro","Ámbar","Almizcle"],
    moment: "ambos", occasions: ["uso-diario","trabajo","fiestas"], climate: "templado",
    sources: ["Lattafa - sitio oficial","Fragrantica"],
  }),
  "asad-bourbon": detail({
    profiles: ["dulce","especiado","gourmand"], short: "Cálido, envolvente y goloso.",
    description: "Ciruela mirabel y lavanda anteceden cacao, nuez moscada y vainilla bourbon.",
    top: ["Ciruela mirabel","Lavanda","Pimienta rosa"], heart: ["Cacao","Nuez moscada","Davana"], base: ["Vainilla bourbon","Maderas","Ámbar"],
    moment: "noche", occasions: ["citas","eventos-especiales","fiestas"], climate: "frio",
    sources: ["Lattafa - sitio oficial","Fragrantica"],
  }),
  "hawas-elixir": detail({
    profiles: ["dulce","gourmand","aromatico"], short: "Cremoso con contraste herbal.",
    description: "Menta y lavanda acompañan chocolate oscuro, benjuí y vainilla sobre una base cálida.",
    top: ["Menta","Bergamota","Limón"], heart: ["Lavanda","Chocolate oscuro"], base: ["Benjuí","Vainilla","Haba tonka"],
    moment: "noche", occasions: ["citas","fiestas","uso-diario"], climate: "frio",
    sources: ["Rasasi - sitio oficial","Fragrantica"],
  }),
  "creed-aventus": detail({
    profiles: ["frutal","amaderado","citrico"], short: "Frutal, elegante y ligeramente ahumado.",
    description: "Piña y bergamota se enlazan con abedul y maderas.",
    top: ["Piña","Bergamota","Manzana","Limón"], heart: ["Abedul","Jazmín","Rosa"], base: ["Musgo","Almizcle","Ámbar gris","Vainilla"],
    moment: "ambos", occasions: ["trabajo","eventos-especiales","citas"], climate: "versatil",
    sources: ["Creed - sitio oficial","Fragrantica","Aventus puede variar entre lotes"],
  }),
  "althair": detail({
    profiles: ["dulce","gourmand","especiado"], short: "Cremoso, refinado y cálido.",
    description: "Vainilla bourbon y canela se apoyan en flor de azahar, praliné y maderas.",
    top: ["Cardamomo","Bergamota","Canela"], heart: ["Flor de azahar","Guisantes"], base: ["Vainilla bourbon","Praliné","Maderas"],
    moment: "noche", occasions: ["citas","eventos-especiales","fiestas"], climate: "frio",
    sources: ["Parfums de Marly - sitio oficial","Fragrantica"],
  }),
  "lacoste-red": detail({
    profiles: ["fresco","frutal","amaderado"], short: "Deportivo, verde y juvenil.",
    description: "Manzana verde y cedro se acompañan de pino, jazmín y vetiver.",
    top: ["Manzana verde","Notas frutales"], heart: ["Pino","Jazmín"], base: ["Cedro","Vetiver","Maderas"],
    moment: "dia", occasions: ["universidad","uso-diario","deporte"], climate: "calido",
    sources: ["Lacoste - información comercial","Fragrantica"],
  }),
  "erba-pura": detail({
    profiles: ["frutal","citrico","dulce"], short: "Frutal, luminoso y envolvente.",
    description: "Naranja y limón se suman a frutos mediterráneos, vainilla y almizcle.",
    top: ["Naranja","Limón","Bergamota"], heart: ["Frutas mediterráneas"], base: ["Vainilla","Almizcle","Ámbar"],
    moment: "ambos", occasions: ["uso-diario","fiestas","citas"], climate: "versatil",
    sources: ["Xerjoff - sitio oficial","Fragrantica"],
  }),
  "odyssey-mandarin-sky": detail({
    profiles: ["citrico","dulce","gourmand"], short: "Cítrico con dulzura acaramelada.",
    description: "Mandarina y naranja se entrelazan con azafrán, caramelo y haba tonka.",
    top: ["Mandarina","Naranja"], heart: ["Azafrán","Notas dulces"], base: ["Caramelo","Haba tonka","Ámbar"],
    moment: "ambos", occasions: ["citas","uso-diario","fiestas"], climate: "templado",
    sources: ["Armaf - sitio oficial","Fragrantica"],
  }),
} satisfies Record<OlfactoryPerfumeId, PerfumeOlfactoryDetails>;
