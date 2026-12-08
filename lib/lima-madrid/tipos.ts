// Superlandings de pasajes Lima–Madrid ida y vuelta (/lima-madrid), pedidas por gerencia el 6-dic-2026.

export type Temporada = "alta" | "media" | "baja";

export interface Mes {
  n: number;
  slug: string;
  nombre: string;
  temporada: Temporada;
  // Tarifa «desde» ida y vuelta en económica, comprando con anticipación. Referencial.
  desde: number;
  // Lo que distingue a Madrid ese mes: clima y lo que pasa en la ciudad.
  clima: string;
  nota: string;
}

export interface Aerolinea {
  slug: string;
  nombre: string;
  directo: boolean;
  // «vuelo directo de unas 12 horas» o «con escala en Ámsterdam».
  ruta: string;
  // Lo que suma sobre la tarifa más baja del mes, según lo publicado por cada aerolínea (6-dic-2026).
  extra: number;
  nota: string;
  // Programa de millas y alianza: dato público de cada aerolínea.
  millas?: string;
}

export interface Duracion {
  slug: string;
  nombre: string;
  // «15 días en Madrid»: va en el H1.
  frase: string;
  dias: number;
  extra: number;
  consejo: string;
}

export interface Perfil {
  slug: string;
  nombre: string;
  // «para estudiantes», «en familia»: va detrás de «Lima Madrid ida y vuelta».
  sufijo: string;
  // Versión corta para el título de Google: «visita familiar».
  corto: string;
  consejo: string;
  pregunta: { q: string; a: string };
  foto: TemaFoto;
}

export interface Ciudad {
  slug: string;
  nombre: string;
  // Tramo nacional ida y vuelta hasta Lima en el mismo boleto, por persona (mismo dato que /espana/pasajes-*).
  recargo: number;
  conexion: string;
}

export interface Especial {
  slug: string;
  nombre: string;
  // «en las rebajas de enero», «en el verano europeo»: va en el H1.
  en: string;
  mes: number;
  fechas: string;
  extra: number;
  consejo: string;
  foto: TemaFoto;
}

export interface Promo {
  slug: string;
  nombre: string;
  // Sello corto de la portada: «Compra anticipada».
  sello: string;
  // «con maleta de 23 kg», «en vuelo directo»: va en el H1.
  frase: string;
  extra: number;
  gancho: string;
  // Solo para aerolíneas con (true) o sin (false) vuelo directo; undefined = todas.
  directo?: boolean;
}

export type TemaFoto =
  | "iconos" | "vuelo" | "navidad" | "verano" | "semana-santa" | "escapadas" | "estudiantes" | "familia" | "pareja" | "negocios";

// Cómo se ve la portada: cada familia de páginas tiene su propio estilo para que no parezcan copias.
export type Estilo = "foto" | "boleto" | "calendario" | "ruta";

export type Dim = "mes" | "aerolinea" | "duracion" | "perfil" | "ciudad" | "especial" | "promo";

export interface PaginaLM {
  // undefined = la portada /lima-madrid.
  variante?: string;
  clase: string;
  mes?: Mes;
  aerolinea?: Aerolinea;
  duracion?: Duracion;
  perfil?: Perfil;
  ciudad?: Ciudad;
  especial?: Especial;
  promo?: Promo;
  tanda: number;
}
