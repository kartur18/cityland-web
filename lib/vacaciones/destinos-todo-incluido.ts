import type { Destino, PerfilId } from "@/lib/vacaciones/tipos";
import { FOTOS_VAC } from "@/lib/vacaciones/fotos";
import { h, mes } from "@/lib/vacaciones/destinos-principales";

// Playas todo incluido que viven bajo /vacaciones/todo-incluido. Punta Cana, Aruba y Cartagena tienen su propia superlanding.
const TODOS: PerfilId[] = ["luna-de-miel", "en-pareja", "en-familia", "con-amigos", "adultos-mayores", "en-grupo"];
const BASE_INCLUYE = ["Vuelo ida y vuelta desde Lima", "Traslados aeropuerto – hotel – aeropuerto", "Hotel todo incluido", "Asistencia al viajero"];
const NO_INCLUYE = ["Excursiones opcionales", "Propinas", "Gastos personales"];

const CARIBE_MESES = (seco: string, lluvia: string) => [
  mes("24-29 °C", "poca", "alta", `${seco} La temporada más pedida desde el Perú.`),
  mes("24-29 °C", "poca", "alta", `${seco} Vacaciones escolares: separa con tiempo.`),
  mes("25-30 °C", "poca", "media", "Sigue el clima seco y bajan un poco las tarifas."),
  mes("26-31 °C", "poca", "media", "Buen clima; Semana Santa sube los precios esa semana."),
  mes("27-32 °C", "media", "baja", "Llegan lluvias cortas; de los meses más baratos."),
  mes("27-32 °C", "media", "baja", `${lluvia} Buenas tarifas antes de julio.`),
  mes("27-32 °C", "media", "alta", "Vacaciones de medio año y Fiestas Patrias en el Perú."),
  mes("27-32 °C", "media", "media", "Mucho calor y mar tibio; precios intermedios."),
  mes("27-31 °C", "mucha", "baja", `${lluvia} Las tarifas más bajas del año.`),
  mes("26-31 °C", "mucha", "baja", "Época de lluvias; hoteles con buenos precios."),
  mes("25-30 °C", "media", "baja", "Las lluvias bajan a fin de mes; buen momento para ahorrar."),
  mes("24-29 °C", "poca", "alta", "Vuelve el clima seco; Navidad y Año Nuevo son lo más caro."),
];

export const CANCUN: Destino = {
  slug: "cancun",
  nombre: "Cancún",
  pais: "México",
  grupo: "todo-incluido",
  gancho: "Mar turquesa y resorts todo incluido",
  resumen: "Zona hotelera frente al Caribe mexicano, con Tulum, Xcaret y cenotes cerca.",
  vuelo: { horas: "Unas 5 h 40 min en vuelo directo o 7 h 30 min vía Panamá", ruta: "Lima – Cancún", aerolineas: ["LATAM", "Copa (vía Panamá)", "Avianca (vía Bogotá)"] },
  hoteles: [
    h("oasis-palm", "Oasis Palm", "Zona Hotelera", 4, true, 1199, 160, ["en-familia", "con-amigos", "en-grupo"], "todo incluido de buen precio en la zona hotelera"),
    h("melia-casa-maya", "Meliá Casa Maya", "Zona Hotelera", 4, true, 1349, 175, ["en-familia", "en-pareja", "adultos-mayores"], "frente a la playa, cerca de la zona de restaurantes"),
    h("iberostar-selection-cancun", "Iberostar Selection Cancún", "Zona Hotelera", 5, true, 1449, 195, ["luna-de-miel", "en-pareja", "adultos-mayores"], "5 estrellas con playa amplia y spa"),
    h("sandos-cancun", "Sandos Cancún", "Puerto Cancún", 5, true, 1549, 205, ["en-familia", "en-pareja", "luna-de-miel"], "moderno, con piscinas grandes y club de niños"),
  ],
  meses: CARIBE_MESES("Seco y con mar calmado.", "Temporada de huracanes del Caribe."),
  imperdibles: [
    { nombre: "Isla Mujeres", texto: "Catamarán con snorkel y playa Norte." },
    { nombre: "Tulum", texto: "Ruinas mayas frente al mar turquesa." },
    { nombre: "Chichén Itzá", texto: "Una de las 7 maravillas del mundo moderno." },
    { nombre: "Cenotes", texto: "Pozas de agua cristalina en la Riviera Maya." },
  ],
  incluye: BASE_INCLUYE,
  noIncluye: NO_INCLUYE,
  requisitos: [
    "Los peruanos necesitan visa mexicana (o una visa vigente de EE. UU., Canadá, Japón, Reino Unido o Schengen).",
    "Pasaporte con al menos 6 meses de vigencia.",
    "Te ayudamos a revisar tu caso antes de comprar.",
  ],
  fuenteRequisitos: "https://embamex.sre.gob.mx/peru/",
  fotos: FOTOS_VAC.cancun,
  perfiles: TODOS,
};

export const VARADERO: Destino = {
  slug: "varadero",
  nombre: "Varadero",
  pais: "Cuba",
  grupo: "todo-incluido",
  gancho: "Playa de 20 km y La Habana de regalo",
  resumen: "Una de las playas más largas del Caribe, con todo incluido y La Habana a dos horas.",
  vuelo: { horas: "Unas 7 h con escala en Panamá", ruta: "Lima – La Habana", aerolineas: ["Copa (vía Panamá)"] },
  hoteles: [
    h("starfish-cuatro-palmas", "Starfish Cuatro Palmas", "Varadero", 4, true, 999, 120, ["con-amigos", "en-grupo", "en-pareja"], "en el centro de Varadero, cerca de todo"),
    h("resonance-musique", "Resonance Musique", "Varadero", 4, true, 1019, 125, ["en-pareja", "adultos-mayores"], "solo adultos, ambiente tranquilo"),
    h("resonance-blu", "Resonance Blu", "Varadero", 4, true, 1039, 125, ["en-familia", "con-amigos"], "frente al mar con piscinas amplias"),
    h("royalton-hicacos", "Royalton Hicacos", "Península de Hicacos", 5, true, 1149, 150, ["luna-de-miel", "en-pareja", "adultos-mayores"], "5 estrellas solo adultos, al final de la península"),
  ],
  meses: CARIBE_MESES("Seco y fresco para el Caribe.", "Lluvias y huracanes del Caribe."),
  imperdibles: [
    { nombre: "La Habana Vieja", texto: "Plazas coloniales, autos clásicos y el Malecón." },
    { nombre: "Cueva de Saturno", texto: "Cenote para nadar cerca del aeropuerto." },
    { nombre: "Cayo Blanco", texto: "Catamarán con snorkel y playa de arena blanca." },
    { nombre: "Matanzas", texto: "La «Venecia de Cuba», con sus puentes y teatro." },
  ],
  incluye: [...BASE_INCLUYE, "Tarjeta de turista de Cuba"],
  noIncluye: NO_INCLUYE,
  requisitos: [
    "Pasaporte con al menos 6 meses de vigencia.",
    "Tarjeta de turista de Cuba: te la gestionamos con el paquete.",
    "Seguro de viaje obligatorio, ya incluido en la asistencia.",
  ],
  fotos: FOTOS_VAC.varadero,
  perfiles: TODOS,
};

export const SAN_ANDRES: Destino = {
  slug: "san-andres",
  nombre: "San Andrés",
  pais: "Colombia",
  grupo: "todo-incluido",
  gancho: "El mar de siete colores",
  resumen: "Isla colombiana del Caribe famosa por su mar de siete colores y los Decameron todo incluido.",
  vuelo: { horas: "Unas 7 h 30 min con escala en Bogotá", ruta: "Lima – San Andrés", aerolineas: ["Avianca (vía Bogotá)", "LATAM (vía Bogotá)"] },
  hoteles: [
    h("decameron-isleno", "Decameron Isleño", "Centro de San Andrés", 3, true, 899, 110, ["con-amigos", "en-grupo", "en-familia"], "en el centro, frente a la playa principal"),
    h("decameron-maryland", "Decameron Maryland", "San Andrés", 4, true, 969, 120, ["en-familia", "adultos-mayores", "en-pareja"], "frente al mar, tranquilo y cerca del centro"),
    h("decameron-marazul", "Decameron Marazul", "San Luis", 4, true, 1019, 125, ["luna-de-miel", "en-pareja", "en-familia"], "en la costa de San Luis, con aguas calmadas"),
  ],
  meses: CARIBE_MESES("Seco y con brisa.", "Lluvias del Caribe."),
  imperdibles: [
    { nombre: "Johnny Cay", texto: "Cayo de arena blanca a 15 minutos en lancha." },
    { nombre: "Acuario y Haynes Cay", texto: "Snorkel con rayas en aguas poco profundas." },
    { nombre: "Vuelta a la isla", texto: "En mula (carrito), por La Piscinita y West View." },
    { nombre: "Hoyo Soplador", texto: "Géiser natural de agua de mar." },
  ],
  incluye: BASE_INCLUYE,
  noIncluye: ["Tarjeta de turismo de San Andrés (se paga al llegar)", ...NO_INCLUYE],
  requisitos: [
    "Los peruanos no necesitan visa.",
    "Pasaporte vigente o DNI (te lo confirmamos al cotizar).",
    "Tarjeta de turismo de la isla, que se paga antes de abordar en Colombia.",
  ],
  fotos: FOTOS_VAC["san-andres"],
  perfiles: TODOS,
};

export const CURAZAO: Destino = {
  slug: "curazao",
  nombre: "Curazao",
  pais: "Curazao",
  grupo: "todo-incluido",
  gancho: "Casas de colores y playas escondidas",
  resumen: "Isla del Caribe holandés con Willemstad de colores y calas de agua cristalina, fuera de la zona de huracanes.",
  vuelo: { horas: "Unas 6 h 30 min con escala", ruta: "Lima – Curazao", aerolineas: ["Avianca (vía Bogotá)", "Copa (vía Panamá)"] },
  hoteles: [
    h("kunuku-aqua", "Kunuku Aqua Resort", "Willemstad", 4, true, 1099, 150, ["con-amigos", "en-familia", "en-grupo"], "todo incluido de buen precio cerca de Willemstad"),
    h("sunscape-curacao", "Sunscape Curaçao Resort", "Piscadera Bay", 4, true, 1249, 170, ["en-familia", "en-pareja", "adultos-mayores"], "frente al mar, con club de niños"),
    h("dreams-curacao", "Dreams Curaçao Resort", "Piscadera Bay", 5, true, 1549, 210, ["luna-de-miel", "en-pareja"], "5 estrellas con playa propia y restaurantes a la carta"),
  ],
  meses: CARIBE_MESES("Seco y con brisa constante.", "Curazao está fuera de la zona de huracanes."),
  imperdibles: [
    { nombre: "Willemstad", texto: "Casas de colores de Punda y el puente flotante Reina Emma." },
    { nombre: "Playa Kenepa", texto: "La cala más fotografiada de la isla." },
    { nombre: "Klein Curaçao", texto: "Isla deshabitada con faro y tortugas." },
    { nombre: "Playa Lagun", texto: "Snorkel entre peces de colores." },
  ],
  incluye: BASE_INCLUYE,
  noIncluye: NO_INCLUYE,
  requisitos: [
    "Pasaporte con al menos 6 meses de vigencia.",
    "Tarjeta de inmigración digital antes de viajar.",
    "Certificado de vacuna contra la fiebre amarilla; te confirmamos los requisitos vigentes al cotizar.",
  ],
  fotos: FOTOS_VAC.curazao,
  perfiles: TODOS,
};
