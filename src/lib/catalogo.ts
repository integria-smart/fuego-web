// Datos tomados del catálogo general (noviembre 2026). Precios por confirmar para 2027.
// En la versión completa esto se lee de Supabase.

export const WHATSAPP = "573116160084";

export function linkWhatsApp(mensaje: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

export type Pieza = {
  id: string;
  nombre: string;
  linea: string;
  detalle: string;
  precio: string;
  /** Precio de cada unidad cuando se llevan doce o más. */
  docena?: number;
  /** Aromas para elegir antes de pedir. */
  aromas?: string[];
  foto: string;
};

export const velas: Pieza[] = [
  {
    id: "florecer",
    nombre: "Florecer",
    linea: "Aromática Premium · 220 g",
    detalle: "Para los días en que algo nuevo quiere abrirse.",
    precio: "$80.000",
    aromas: ["Florecer", "Serena", "Amarte"],
    foto: "/img/florecer.webp",
  },
  {
    id: "lavanda-vainilla",
    nombre: "Lavanda Vainilla",
    linea: "Aromática Premium · 220 g",
    detalle: "Para que el día se despida despacio y la noche llegue en calma.",
    precio: "$80.000",
    foto: "/img/lavanda-vainilla.webp",
  },
  {
    id: "festival-rosa",
    nombre: "Festival Rosa",
    linea: "Aromática Premium · 220 g",
    detalle: "Un jardín en fiesta, hecho para regalar alegría.",
    precio: "$80.000",
    foto: "/img/festival-rosa.webp",
  },
  {
    id: "premium",
    nombre: "Mandarina, Café y Caballero Noche",
    linea: "Aromática Premium · 220 g",
    detalle: "Tres aromas con alma propia, cada uno vestido de su color.",
    precio: "$80.000",
    aromas: ["Mandarina", "Café", "Caballero Noche"],
    foto: "/img/premium.webp",
  },
  {
    id: "vela-postre",
    nombre: "Vela Postre",
    linea: "Galleta y crema · 220 g",
    detalle: "Dulce a la vista y al aire, como un antojo que no se acaba.",
    precio: "$80.000",
    foto: "/img/vela-postre.webp",
  },
  {
    id: "clasica",
    nombre: "Clásica",
    linea: "130 g",
    detalle: "Bosque y limón, flores intensas, vainilla y verbena o sandía fresca.",
    precio: "$65.000",
    aromas: ["Maderable cítrico limón", "Floral intenso", "Vainilla verbena", "Sandía"],
    foto: "/img/clasica.webp",
  },
  {
    id: "cumpleanos",
    nombre: "Edición Cumpleaños",
    linea: "Galleta y crema · 130 g",
    detalle: "Un deseo de cumpleaños que se enciende antes de pedirlo.",
    precio: "$65.000",
    foto: "/img/cumpleanos.webp",
  },
];

// Los precios que se salen de su tamaño están así en el catálogo; por confirmar con Mónica.
export const arreglosMaxi: Pieza[] = [
  {
    id: "arreglo-maxi-morado-nude",
    nombre: "Morado y nude",
    linea: "Bouquet Maxi · 10 a 15 flores",
    detalle: "",
    precio: "$200.000",
    foto: "/img/c-arreglo-maxi-morado-nude.webp",
  },
  {
    id: "arreglo-maxi-morado-beige",
    nombre: "Morado y beige",
    linea: "Bouquet Maxi · 10 a 15 flores",
    detalle: "",
    precio: "$200.000",
    foto: "/img/c-arreglo-maxi-morado-beige.webp",
  },
  {
    id: "arreglo-maxi-celeste-blanco",
    nombre: "Celeste y blanco",
    linea: "Bouquet Maxi · 10 a 15 flores",
    detalle: "",
    precio: "$200.000",
    foto: "/img/c-arreglo-maxi-celeste-blanco.webp",
  },
  {
    id: "arreglo-maxi-lila-crema",
    nombre: "Lila y crema",
    linea: "Bouquet Maxi · 10 a 15 flores",
    detalle: "",
    precio: "$200.000",
    foto: "/img/c-arreglo-maxi-lila-crema.webp",
  },
  {
    id: "arreglo-maxi-naranja",
    nombre: "Naranja y dorado",
    linea: "Bouquet Maxi · 10 a 15 flores",
    detalle: "",
    precio: "$200.000",
    foto: "/img/c-arreglo-maxi-naranja.webp",
  },
  {
    id: "arreglo-maxi-vinotinto",
    nombre: "Vinotinto y rosa",
    linea: "Bouquet Maxi · 10 a 15 flores",
    detalle: "",
    precio: "$150.000",
    foto: "/img/c-arreglo-maxi-vinotinto.webp",
  },
];

export const arreglosMediano: Pieza[] = [
  {
    id: "arreglo-mediano-multicolor",
    nombre: "Multicolor",
    linea: "Bouquet Mediano · 8 a 10 flores",
    detalle: "",
    precio: "$150.000",
    foto: "/img/c-arreglo-mediano-multicolor.webp",
  },
  {
    id: "arreglo-mediano-amarillo-nude",
    nombre: "Amarillo y nude",
    linea: "Bouquet Mediano · 8 a 10 flores",
    detalle: "",
    precio: "$150.000",
    foto: "/img/c-arreglo-mediano-amarillo-nude.webp",
  },
  {
    id: "arreglo-mediano-verde-beige",
    nombre: "Verde y beige",
    linea: "Bouquet Mediano · 8 a 10 flores",
    detalle: "",
    precio: "$150.000",
    foto: "/img/c-arreglo-mediano-verde-beige.webp",
  },
  {
    id: "arreglo-mediano-morado-nude",
    nombre: "Morado y nude",
    linea: "Bouquet Mediano · 8 a 10 flores",
    detalle: "",
    precio: "$150.000",
    foto: "/img/c-arreglo-mediano-morado-nude.webp",
  },
  {
    id: "arreglo-mediano-blanco-rosado",
    nombre: "Blanco y rosado",
    linea: "Bouquet Mediano · 8 a 10 flores",
    detalle: "",
    precio: "$150.000",
    foto: "/img/c-arreglo-mediano-blanco-rosado.webp",
  },
  {
    id: "arreglo-mediano-amarillo-beige",
    nombre: "Amarillo y beige",
    linea: "Bouquet Mediano · 8 a 10 flores",
    detalle: "",
    precio: "$120.000",
    foto: "/img/c-arreglo-mediano-amarillo-beige.webp",
  },
];

export const arreglosMini: Pieza[] = [
  {
    id: "arreglo-mini-lila-beige",
    nombre: "Lila y beige",
    linea: "Bouquet Mini · 6 a 8 flores",
    detalle: "",
    precio: "$100.000",
    foto: "/img/c-arreglo-mini-lila-beige.webp",
  },
  {
    id: "arreglo-mini-gris-rosa",
    nombre: "Gris y rosa",
    linea: "Bouquet Mini · 6 a 8 flores",
    detalle: "",
    precio: "$100.000",
    foto: "/img/c-arreglo-mini-gris-rosa.webp",
  },
  {
    id: "arreglo-mini-rosa-blanco",
    nombre: "Rosa y blanco",
    linea: "Bouquet Mini · 6 a 8 flores",
    detalle: "",
    precio: "$100.000",
    foto: "/img/c-arreglo-mini-rosa-blanco.webp",
  },
  {
    id: "arreglo-mini-azul-blanco",
    nombre: "Azul y blanco",
    linea: "Bouquet Mini · 6 a 8 flores",
    detalle: "",
    precio: "$100.000",
    foto: "/img/c-arreglo-mini-azul-blanco.webp",
  },
  {
    id: "arreglo-mini-rosa",
    nombre: "Rosa intenso",
    linea: "Bouquet Mini · 6 a 8 flores",
    detalle: "",
    precio: "$100.000",
    foto: "/img/c-arreglo-mini-rosa.webp",
  },
  {
    id: "arreglo-mini-gris-crema",
    nombre: "Gris y crema",
    linea: "Bouquet Mini · 6 a 8 flores",
    detalle: "",
    precio: "$100.000",
    foto: "/img/c-arreglo-mini-gris-crema.webp",
  },
  {
    id: "arreglo-mini-verde-blanco",
    nombre: "Verde y blanco",
    linea: "Bouquet Mini · 6 a 8 flores",
    detalle: "",
    precio: "$100.000",
    foto: "/img/c-arreglo-mini-verde-blanco.webp",
  },
  {
    id: "arreglo-mini-verde-amarillo",
    nombre: "Verde y amarillo",
    linea: "Bouquet Mini · 6 a 8 flores",
    detalle: "",
    precio: "$49.900",
    foto: "/img/c-arreglo-mini-verde-amarillo.webp",
  },
];
