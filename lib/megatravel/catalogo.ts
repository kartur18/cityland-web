import DATOS from "./catalogo.json";

export interface DiaItinerario {
  dia: number;
  titulo: string;
  descripcion: string;
}

export interface PaqueteMegaTravel {
  codigo: string;
  slug: string;
  titulo: string;
  precioUsd: number;
  notaTarifa: string;
  incluyeVuelo: boolean;
  dias: number;
  noches: number;
  ciudades: string[];
  etiqueta: string;
  categorias: string[];
  salidas: string;
  incluye: string[];
  noIncluye: string[];
  itinerario: DiaItinerario[];
  imagenUrl: string;
  flyerUrl: string;
  flyerFullUrl: string;
  videoItinerarioUrl: string | null;
  reelUrl: string | null;
}

export interface CategoriaHub {
  slug: string;
  nombreCorto: string;
  titulo: string;
  tituloSeo: string;
  subtitulo: string;
  descripcionSeo: string;
  badge: string;
  destacado: string;
}

export const CATEGORIAS_HUB: CategoriaHub[] = [
  {
    slug: "2x1",
    nombreCorto: "Ofertas 2x1",
    titulo: "Viajes 2x1 Internacionales desde Perú",
    tituloSeo: "Paquetes 2x1 Internacionales desde Perú | Cityland Travel",
    subtitulo: "Programas 2x1 a Turquía, Dubái, Japón, India y Tailandia con salidas confirmadas.",
    descripcionSeo: "Aprovecha paquetes 2x1 a Turquía, Dubái, Japón, India y Tailandia desde Perú. Precios claros en USD, itinerario completo y asesoría directa por WhatsApp.",
    badge: "Ofertas 2x1",
    destacado: "Desde $599 USD",
  },
  {
    slug: "turquia-y-dubai",
    nombreCorto: "Turquía y Dubái",
    titulo: "Paquetes a Turquía y Dubái desde Perú",
    tituloSeo: "Paquetes a Turquía y Dubái desde Lima | Cityland Travel",
    subtitulo: "Estambul, Capadocia, Pamukkale, Dubái, Abu Dhabi e Islas de Grecia con guía en español.",
    descripcionSeo: "Viajes a Turquía y Dubái desde Lima: opciones 2x1, programas con vuelo incluido y circuitos por Grecia. Cotiza y separa tu cupo por WhatsApp.",
    badge: "Turquía y Dubái",
    destacado: "Desde $599 USD",
  },
  {
    slug: "europa",
    nombreCorto: "Europa",
    titulo: "Circuitos por Europa desde Lima",
    tituloSeo: "Circuitos por Europa desde Lima con Vuelo | Cityland Travel",
    subtitulo: "Recorridos por Madrid, París, Londres, Roma, Florencia, Venecia y Suiza con boletos aéreos.",
    descripcionSeo: "Circuitos por Europa todo organizado desde Lima con boletos aéreos, hoteles, desayunos y guía en español. Separa tu cupo con un adelanto.",
    badge: "Europa con Vuelo",
    destacado: "Desde $3,199 USD",
  },
  {
    slug: "caribe-punta-cana",
    nombreCorto: "Punta Cana y Caribe",
    titulo: "Paquetes Todo Incluido a Punta Cana",
    tituloSeo: "Paquetes a Punta Cana Todo Incluido desde Lima | Cityland Travel",
    subtitulo: "Vuelos ida y vuelta desde Lima, traslados, resort Todo Incluido y asistencia médica.",
    descripcionSeo: "Viaja a Punta Cana Todo Incluido desde Lima con vuelos Latam, traslados, 4 noches de resort y asistencia médica. Cotiza hoy por WhatsApp.",
    badge: "Caribe Todo Incluido",
    destacado: "Desde $899 USD",
  },
  {
    slug: "asia",
    nombreCorto: "Asia",
    titulo: "Paquetes a Japón, Tailandia, India y China",
    tituloSeo: "Viajes a Japón, Tailandia, India y China desde Perú | Cityland Travel",
    subtitulo: "Tokio, Osaka, Bangkok, Phuket, Taj Mahal, Varanasi y Gran Muralla con guías en español.",
    descripcionSeo: "Paquetes a Japón 2x1, Tailandia con Phuket, India con Varanasi y China clásica desde Perú. Itinerarios completos y reserva directa.",
    badge: "Asia y Exóticos",
    destacado: "Desde $1,011 USD",
  },
  {
    slug: "medio-oriente",
    nombreCorto: "Egipto y Jordania",
    titulo: "Paquetes a Egipto y Jordania desde Perú",
    tituloSeo: "Paquetes a Egipto y Jordania desde Lima | Cityland Travel",
    subtitulo: "Pirámides de Guiza, Crucero por el Nilo, Petra y desierto de Wadi Rum con guía en español.",
    descripcionSeo: "Circuitos por Egipto Clásico y Raíces de Jordania con entradas, crucero por el Nilo, Petra y guías en español. Separa tu viaje con Cityland Travel.",
    badge: "Egipto y Jordania",
    destacado: "Desde $940 USD",
  },
  {
    slug: "centroamerica",
    nombreCorto: "Centroamérica",
    titulo: "Paquetes a Centroamérica desde Lima",
    tituloSeo: "Gran Triángulo Centroamericano con Vuelo desde Lima | Cityland Travel",
    subtitulo: "Guatemala, Antigua, Lago Atitlán, Copán y El Salvador con boletos aéreos Copa Airlines.",
    descripcionSeo: "Descubre Guatemala, Honduras y El Salvador con vuelos desde Lima, hoteles, desayunos y visitas guiadas. Cotiza directo por WhatsApp.",
    badge: "Centroamérica",
    destacado: "Desde $1,699 USD",
  },
  {
    slug: "bloqueos",
    nombreCorto: "Bloqueos",
    titulo: "Bloqueos Confirmados con Vuelo desde Lima",
    tituloSeo: "Bloqueos de Viajes Internacionales con Vuelo | Cityland Travel",
    subtitulo: "Cupos aéreos y hoteleros ya bloqueados para Europa y Tailandia en fechas clave.",
    descripcionSeo: "Aparta tu lugar en salidas confirmadas a Europa y Tailandia con vuelos incluidos desde Lima. Cupos limitados.",
    badge: "Cupos Bloqueados",
    destacado: "Salidas 2026–2027",
  },
  {
    slug: "eeuu-y-canada",
    nombreCorto: "EE.UU. y Canadá",
    titulo: "Paquetes a Estados Unidos y Canadá desde Perú",
    tituloSeo: "Paquetes a Estados Unidos, Orlando, Nueva York y Canadá | Cityland Travel",
    subtitulo: "Circuitos por Nueva York, Costa Este, Costa Oeste, Orlando, Miami y Canadá.",
    descripcionSeo: "Viajes organizados a Estados Unidos y Canadá desde Perú: Nueva York, Washington, Orlando, Las Vegas y Cataratas del Niágara.",
    badge: "EE.UU. y Canadá",
    destacado: "Circuitos 2026–2027",
  },
  {
    slug: "sudamerica",
    nombreCorto: "Sudamérica",
    titulo: "Paquetes a Sudamérica desde Lima",
    tituloSeo: "Paquetes a Sudamérica desde Lima: Brasil, Colombia, Chile y Argentina | Cityland Travel",
    subtitulo: "Río de Janeiro, Buenos Aires, Bariloche, Cartagena, San Andrés, Santiago y Patagonia.",
    descripcionSeo: "Escapadas y circuitos por Sudamérica desde Lima: Brasil, Argentina, Chile, Colombia y más con hoteles, traslados y tours.",
    badge: "Sudamérica",
    destacado: "Salidas todo el año",
  },
  {
    slug: "africa",
    nombreCorto: "África y Safaris",
    titulo: "Safaris en África y Marruecos desde Perú",
    tituloSeo: "Safaris en Kenia, Tanzania, Sudáfrica y Marruecos | Cityland Travel",
    subtitulo: "Kenia, Tanzania, Sudáfrica, Marruecos y circuitos combinados con guía en español.",
    descripcionSeo: "Safaris en África y circuitos por Marruecos desde Perú. Vive el Serengeti, Masái Mara, Ciudad del Cabo y Marrakech.",
    badge: "África y Safaris",
    destacado: "Experiencias únicas",
  },
  {
    slug: "cruceros",
    nombreCorto: "Cruceros",
    titulo: "Cruceros Internacionales por el Caribe y Europa",
    tituloSeo: "Cruceros por el Caribe, Bahamas y Mediterráneo | Cityland Travel",
    subtitulo: "Rutas en crucero con pensión completa, entretenimiento a bordo y escalas icónicas.",
    descripcionSeo: "Cruceros por el Caribe, Bahamas y Mediterráneo desde Perú con asesoría de embarque, visas y vuelos desde Lima.",
    badge: "Cruceros",
    destacado: "Todo a bordo",
  },
];

const PRIORIDAD_ETIQUETA: Record<string, number> = {
  "2x1": 0,
  "Top Ventas": 1,
  "Bloqueo": 2,
  "Paquete": 3,
  "Terrestre": 4,
};

const PAQUETES = ([...DATOS] as PaqueteMegaTravel[]).sort((a, b) => {
  const pa = PRIORIDAD_ETIQUETA[a.etiqueta] ?? 9;
  const pb = PRIORIDAD_ETIQUETA[b.etiqueta] ?? 9;
  if (pa !== pb) return pa - pb;
  return a.precioUsd - b.precioUsd;
});

export function obtenerPaquetes(): PaqueteMegaTravel[] {
  return PAQUETES;
}

export function buscarPaquetePorSlug(slug: string): PaqueteMegaTravel | undefined {
  return PAQUETES.find((p) => p.slug === slug);
}

export function obtenerCategorias(): CategoriaHub[] {
  return CATEGORIAS_HUB;
}

export function buscarCategoria(slug: string): CategoriaHub | undefined {
  return CATEGORIAS_HUB.find((c) => c.slug === slug);
}

export function paquetesPorCategoria(categoriaSlug: string): PaqueteMegaTravel[] {
  return PAQUETES.filter((p) => p.categorias.includes(categoriaSlug));
}

export function paquetesRelacionados(paquete: PaqueteMegaTravel, limite = 3): PaqueteMegaTravel[] {
  return PAQUETES
    .filter((p) => p.codigo !== paquete.codigo && p.categorias.some((c) => paquete.categorias.includes(c)))
    .slice(0, limite);
}

export function formatoTituloCorto(titulo: string): string {
  return titulo
    .toLowerCase()
    .replace(/\b\w/g, (l) => l.toUpperCase())
    .replace(/\b2x1\b/gi, "2x1")
    .replace(/\bExa\b/gi, "EXA")
    .replace(/\bY\b/g, "y")
    .replace(/\bDe\b/g, "de")
    .replace(/\bDel\b/g, "del")
    .replace(/\bEn\b/g, "en")
    .replace(/\bCon\b/g, "con")
    .replace(/\bBy\b/g, "by")
    .replace(/\bTurquia\b/g, "Turquía")
    .replace(/\bDubai\b/g, "Dubái")
    .replace(/\bJapon\b/g, "Japón")
    .replace(/\bParis\b/g, "París")
    .replace(/\bMexico\b/g, "México")
    .replace(/\bRio\b/g, "Río")
    .replace(/\bClasico\b/g, "Clásico")
    .replace(/\bTriangulo\b/g, "Triángulo")
    .replace(/\bSuenos\b/g, "Sueños")
    .replace(/\bRaices\b/g, "Raíces")
    .replace(/\bAmerica\b/g, "América")
    .replace(/\bSudamerica\b/g, "Sudamérica")
    .replace(/\bCentroamerica\b/g, "Centroamérica")
    .replace(/\bAfrica\b/g, "África");
}

export function capitalizarTexto(txt: string): string {
  if (!txt) return "";
  const t = txt.trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}
