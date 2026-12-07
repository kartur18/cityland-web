import type { Ciudad, Especial, Perfil, PerfilId } from "@/lib/vacaciones/tipos";

export const MESES_VAC = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
] as const;

export const NOCHES_VAC = [3, 4, 5, 6, 7] as const;

export const slugNoches = (n: number) => `${n + 1}-dias-${n}-noches`;
export const textoNoches = (n: number) => `${n + 1} días / ${n} noches`;

// No hay vuelos internacionales directos desde provincias: todos conectan en Lima el mismo día.
export const CIUDADES_SALIDA: Ciudad[] = [
  { slug: "arequipa", nombre: "Arequipa", recargo: 120 },
  { slug: "trujillo", nombre: "Trujillo", recargo: 110 },
  { slug: "chiclayo", nombre: "Chiclayo", recargo: 110 },
  { slug: "piura", nombre: "Piura", recargo: 120 },
  { slug: "cusco", nombre: "Cusco", recargo: 130 },
];

export const PERFILES: Record<PerfilId, Perfil> = {
  "luna-de-miel": {
    id: "luna-de-miel",
    sufijo: "para luna de miel",
    nombre: "Luna de miel",
    frase: (d) => `Luna de miel en ${d}`,
    consejo: "Pide habitación con vista al mar y avísanos que es tu luna de miel: muchos hoteles suman detalles de bienvenida.",
  },
  "en-pareja": {
    id: "en-pareja",
    sufijo: "en pareja",
    nombre: "En pareja",
    frase: (d) => `${d} en pareja`,
    consejo: "Para dos, conviene un hotel bien ubicado y una o dos excursiones; el resto del tiempo, descanso.",
  },
  "en-familia": {
    id: "en-familia",
    sufijo: "en familia",
    nombre: "En familia",
    frase: (d) => `${d} en familia`,
    consejo: "Con niños, elige hotel con club infantil y piscina poco profunda, y vuelos en horario de día.",
  },
  "con-amigos": {
    id: "con-amigos",
    sufijo: "con amigos",
    nombre: "Con amigos",
    frase: (d) => `${d} con amigos`,
    consejo: "En grupo de amigos, la habitación triple o cuádruple baja el precio por persona.",
  },
  "adultos-mayores": {
    id: "adultos-mayores",
    sufijo: "para adultos mayores",
    nombre: "Adultos mayores",
    frase: (d) => `${d} para adultos mayores`,
    consejo: "Para adultos mayores: vuelos con pocas escalas, traslados privados y hotel con todo a pocos pasos.",
  },
  "en-grupo": {
    id: "en-grupo",
    sufijo: "en grupo",
    nombre: "En grupo",
    frase: (d) => `${d} en grupo`,
    consejo: "Desde 10 personas armamos una cotización de grupo con tarifas y fechas para todos.",
  },
  "viaje-de-promocion": {
    id: "viaje-de-promocion",
    sufijo: "para viaje de promoción",
    nombre: "Viaje de promoción",
    frase: (d) => `Viaje de promoción a ${d}`,
    consejo: "Para promociones armamos el viaje con coordinador, seguro y pagos en cuotas para cada familia.",
  },
};

// Fechas que la gente busca con anticipación desde el Perú (calendario 2027).
export const ESPECIALES: Especial[] = [
  { slug: "ano-nuevo", nombre: "Año Nuevo", mes: 12, fechas: "del 28 de diciembre al 2 de enero", nochesSugeridas: 5, temporada: "alta", consejo: "Es la semana más pedida del año: los cupos se van primero, conviene separar con dos o tres meses de anticipación." },
  { slug: "vacaciones-de-verano", nombre: "Vacaciones de verano", mes: 2, fechas: "de enero a marzo de 2027", nochesSugeridas: 6, temporada: "alta", consejo: "Con los chicos de vacaciones, febrero es el mes más pedido; marzo suele estar un poco más barato." },
  { slug: "san-valentin", nombre: "San Valentín", mes: 2, fechas: "alrededor del 14 de febrero de 2027", nochesSugeridas: 4, temporada: "alta", consejo: "Un viaje corto de 4 noches alcanza para celebrar sin pedir muchos días libres." },
  { slug: "semana-santa", nombre: "Semana Santa", mes: 3, fechas: "del 24 al 28 de marzo de 2027", nochesSugeridas: 4, temporada: "alta", consejo: "Jueves y Viernes Santo son feriados: con 2 o 3 días libres armas un viaje de 5 días." },
  { slug: "fiestas-patrias", nombre: "Fiestas Patrias", mes: 7, fechas: "alrededor del 28 y 29 de julio de 2027", nochesSugeridas: 5, temporada: "alta", consejo: "Los feriados de julio llenan los vuelos: separa desde abril o mayo para tener mejor tarifa." },
  { slug: "vacaciones-de-medio-ano", nombre: "Vacaciones de medio año", mes: 7, fechas: "en la segunda quincena de julio de 2027", nochesSugeridas: 6, temporada: "alta", consejo: "Las vacaciones escolares de julio coinciden con Fiestas Patrias: viaja la primera semana para pagar menos." },
];
