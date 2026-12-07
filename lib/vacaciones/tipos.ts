// Superlandings de vacaciones (/vacaciones): Punta Cana, Cartagena, Aruba, Río, Panamá, Bogotá y todo incluido.

export type Estrellas = 3 | 4 | 5;
export type Temporada = "alta" | "media" | "baja";
export type PerfilId = "luna-de-miel" | "en-pareja" | "en-familia" | "con-amigos" | "adultos-mayores" | "en-grupo" | "viaje-de-promocion";

export interface Hotel {
  slug: string;
  nombre: string;
  zona: string;
  estrellas: Estrellas;
  todoIncluido: boolean;
  // Por persona en doble, 5 días / 4 noches con vuelo desde Lima, temporada baja. Referencial del mercado de Lima.
  precio4n: number;
  // Lo que suma cada noche más (o resta cada noche menos), por persona.
  noche: number;
  perfiles: PerfilId[];
  // Una línea concreta que distingue al hotel (playa, solo adultos, parque acuático…).
  nota: string;
}

export interface MesDestino {
  temp: string;
  lluvia: "poca" | "media" | "mucha";
  temporada: Temporada;
  nota: string;
}

export interface Imperdible {
  nombre: string;
  texto: string;
}

export interface Foto {
  src: string;
  alt: string;
}

export interface Destino {
  slug: string;
  nombre: string;
  pais: string;
  // «principal»: superlanding propia; «todo-incluido»: playa que vive bajo el hub de todo incluido.
  grupo: "principal" | "todo-incluido";
  gancho: string;
  resumen: string;
  vuelo: { horas: string; ruta: string; aerolineas: string[] };
  hoteles: Hotel[];
  meses: MesDestino[];
  imperdibles: Imperdible[];
  incluye: string[];
  noIncluye: string[];
  requisitos: string[];
  fuenteRequisitos?: string;
  fotos: Foto[];
  perfiles: PerfilId[];
}

export interface Ciudad {
  slug: string;
  nombre: string;
  // Recargo por persona del tramo nacional ida y vuelta hasta Lima.
  recargo: number;
}

export interface Perfil {
  id: PerfilId;
  nombre: string;
  // «para luna de miel», «en familia»: va detrás del nombre de un hotel.
  sufijo: string;
  // «Luna de miel en Punta Cana», «Punta Cana en familia»…
  frase: (destino: string) => string;
  consejo: string;
}

export interface Especial {
  slug: string;
  nombre: string;
  mes: number;
  fechas: string;
  nochesSugeridas: number;
  temporada: Temporada;
  consejo: string;
}

export type ClaseVariante =
  | "hotel" | "mes" | "noches" | "perfil" | "especial" | "ciudad"
  | "mes-perfil" | "hotel-mes" | "mes-noches" | "perfil-noches" | "hotel-perfil"
  | "ciudad-mes" | "ciudad-perfil" | "hotel-noches" | "ciudad-noches"
  | "estrellas" | "especial-perfil" | "estrellas-mes" | "estrellas-noches";

export interface PaginaVacaciones {
  destino: Destino;
  // undefined = la superlanding del destino.
  variante?: string;
  clase: ClaseVariante | "hub";
  hotel?: Hotel;
  mes?: number;
  noches?: number;
  perfil?: Perfil;
  especial?: Especial;
  ciudad?: Ciudad;
  estrellas?: Estrellas;
  tanda: number;
}
