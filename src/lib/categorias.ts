import { arreglosMaxi, arreglosMediano, arreglosMini, velas, type Pieza } from "@/lib/catalogo";
import {
  aromas,
  babyShower,
  bautizos,
  bodas,
  corporales,
  corporativos,
  cumpleanos,
  decorativas,
  deseos,
  navidadArtesanalCompleta,
  navidadCorporativa,
  waxmelts,
} from "@/lib/catalogo-completo";

/** Las cinco entradas que pidió Mónica (30 dic 2026) y las colecciones de cada una. */

export type Grupo = {
  id: string;
  nombre: string;
  titulo: [string, string];
  nota: string;
  clima: string;
  brillo: string;
  lista: Pieza[];
};

export type Categoria = {
  id: string;
  nombre: string;
  resumen: string;
  foto: string;
  grupos: Grupo[];
};

const NOTA_RECUERDO = "Con tu color, tu aroma y tu tarjeta, listos para regalar.";

export const categorias: Categoria[] = [
  {
    id: "aromaticas",
    nombre: "Aromáticas",
    resumen: "Velas y aromas para tu casa, tus linos y tu carro",
    foto: "/img/v-lavanda.webp",
    grupos: [
      {
        id: "velas",
        nombre: "Velas",
        titulo: ["Cada aroma guarda", "una intención"],
        nota: "Velas de cera de soja para acompañar tus momentos de calma.",
        clima: "#f1e9dc",
        brillo: "#e9dcc6",
        lista: velas,
      },
      {
        id: "aromas",
        nombre: "Aromas",
        titulo: ["Fragancias que", "se quedan contigo"],
        nota: "Aromas de larga duración para tus linos, tus espacios y tu carro.",
        clima: "#ede4d6",
        brillo: "#c19971",
        lista: aromas,
      },
      {
        id: "waxmelts",
        nombre: "Waxmelts y pebeteros",
        titulo: ["El aroma también", "sabe decorar"],
        nota: "Pastillas de cera de soya en más de veinte aromas y pebeteros de cerámica para encenderlas.",
        clima: "#f3e9d0",
        brillo: "#e7c56a",
        lista: waxmelts,
      },
    ],
  },
  {
    id: "decorativas",
    nombre: "Decorativas",
    resumen: "Formas que dan vida a tus espacios",
    foto: "/img/v-lana.webp",
    grupos: [
      {
        id: "formas",
        nombre: "Para tus espacios",
        titulo: ["Formas que dan vida", "a tus espacios"],
        nota: "Velas para decorar, con el color y el aroma que elijas.",
        clima: "#f1e4dd",
        brillo: "#e3c4bb",
        lista: decorativas,
      },
      {
        id: "deseos",
        nombre: "Velas de deseos",
        titulo: ["Un deseo", "en cada vela"],
        nota: "Cajas listas para encender una intención distinta cada día.",
        clima: "#f5e3cf",
        brillo: "#e08a3c",
        lista: deseos,
      },
    ],
  },
  {
    id: "recordatorios",
    nombre: "Recordatorios",
    resumen: "Bautizos, quince años, bodas y cumpleaños",
    foto: "/img/v-flor.webp",
    grupos: [
      {
        id: "cumpleanos",
        nombre: "Cumpleaños",
        titulo: ["Un deseo para", "cada invitado"],
        nota: NOTA_RECUERDO,
        clima: "#f5e3cf",
        brillo: "#e08a3c",
        lista: cumpleanos,
      },
      {
        id: "bautizos",
        nombre: "Bautizos y comuniones",
        titulo: ["Una luz que", "bendice el camino"],
        nota: NOTA_RECUERDO,
        clima: "#eceae8",
        brillo: "#cfd8e6",
        lista: bautizos,
      },
      {
        id: "bodas",
        nombre: "Bodas y quince años",
        titulo: ["Detalles para un día", "que no se olvida"],
        nota: NOTA_RECUERDO,
        clima: "#f4e5e4",
        brillo: "#e6b3b8",
        lista: bodas,
      },
      {
        id: "baby-shower",
        nombre: "Baby shower",
        titulo: ["Pequeñas luces para", "una gran espera"],
        nota: NOTA_RECUERDO,
        clima: "#e5edee",
        brillo: "#a9cfe0",
        lista: babyShower,
      },
      {
        id: "empresas",
        nombre: "Empresas",
        titulo: ["Detalles que hablan", "por tu marca"],
        nota: "Pequeñas velas con tarjeta para clientes, equipos y fechas especiales.",
        clima: "#f0e0d2",
        brillo: "#ba4719",
        lista: corporativos,
      },
      {
        id: "navidad",
        nombre: "Navidad",
        titulo: ["Una Navidad", "encendida a mano"],
        nota: "Para la noche de las velitas, la novena y los regalos de diciembre.",
        clima: "#f2ddd5",
        brillo: "#c8442c",
        lista: [...navidadArtesanalCompleta, ...navidadCorporativa],
      },
    ],
  },
  {
    id: "corporales",
    nombre: "Corporales",
    resumen: "Una caricia tibia para tu piel",
    foto: "/img/c-corporales-vela-corporal.webp",
    grupos: [
      {
        id: "corporales",
        nombre: "Corporales",
        titulo: ["Una caricia tibia", "para tu piel"],
        nota: "Velas que se derriten en una crema de manteca de karité y aceite de coco, para hidratar tu piel de forma natural.",
        clima: "#f0e3d2",
        brillo: "#d9b98f",
        lista: corporales,
      },
    ],
  },
  {
    id: "arreglos",
    nombre: "Arreglos florales",
    resumen: "Flores que no se marchitan, se encienden",
    foto: "/img/v-bouquet-verde.webp",
    grupos: [
      {
        id: "maxi",
        nombre: "Maxi",
        titulo: ["Flores que no se marchitan,", "se encienden"],
        nota: "De 10 a 15 flores, y cada una es una vela aromática. Tú eliges aroma y colores, y llega con una tarjeta con tus palabras.",
        clima: "#f3e0e2",
        brillo: "#c98aa0",
        lista: arreglosMaxi,
      },
      {
        id: "mediano",
        nombre: "Mediano",
        titulo: ["El punto justo entre", "el detalle y la sorpresa"],
        nota: "De 8 a 10 flores, y cada una es una vela aromática. Tú eliges aroma y colores, y llega con una tarjeta con tus palabras.",
        clima: "#eceadb",
        brillo: "#b9c29a",
        lista: arreglosMediano,
      },
      {
        id: "mini",
        nombre: "Mini",
        titulo: ["Pequeño como un secreto,", "tierno como un abrazo"],
        nota: "De 6 a 8 flores, y cada una es una vela aromática. Tú eliges aroma y colores, y llega con una tarjeta con tus palabras.",
        clima: "#f5e5df",
        brillo: "#e9a9a4",
        lista: arreglosMini,
      },
    ],
  },
];
