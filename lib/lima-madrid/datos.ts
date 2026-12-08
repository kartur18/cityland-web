import type { Aerolinea, Ciudad, Duracion, Especial, Mes, Perfil, Promo } from "@/lib/lima-madrid/tipos";

// Tarifas «desde» calibradas el 6-dic-2026 con lo que publican las aerolíneas para Lima–Madrid ida y vuelta en económica
// (Avianca $1,294, Air Europa $1,298, Iberia $1,358, LATAM $1,359-1,453, KLM $1,426-1,667, Air France $1,492).
// Abril a junio = $999: tarifa de compra anticipada confirmada por gerencia (misma de /viaja-a-madrid, 13-nov-2026).
// Nunca más bajas que el mercado: atraen mensajes de gente que busca algo que no existe.
export const MESES: Mes[] = [
  { n: 1, slug: "enero", nombre: "enero", temporada: "media", desde: 1399, clima: "invierno seco, de 3 a 11 °C", nota: "La cabalgata de Reyes llena el centro el 5 de enero y el 7 empiezan las rebajas." },
  { n: 2, slug: "febrero", nombre: "febrero", temporada: "baja", desde: 1299, clima: "frío y soleado, de 4 a 13 °C", nota: "Pocos turistas, museos sin colas y una de las tarifas más bajas del verano peruano." },
  { n: 3, slug: "marzo", nombre: "marzo", temporada: "baja", desde: 1299, clima: "fin del invierno, de 6 a 17 °C", nota: "Llega la primavera y, a fin de mes, la Semana Santa con procesiones en el centro." },
  { n: 4, slug: "abril", nombre: "abril", temporada: "baja", desde: 999, clima: "primavera, de 8 a 19 °C", nota: "El Retiro florece y las terrazas abren: el mejor clima para caminar Madrid." },
  { n: 5, slug: "mayo", nombre: "mayo", temporada: "baja", desde: 999, clima: "primavera cálida, de 11 a 23 °C", nota: "El 15 de mayo son las fiestas de San Isidro, patrón de Madrid, con verbenas y conciertos gratis." },
  { n: 6, slug: "junio", nombre: "junio", temporada: "media", desde: 999, clima: "inicio del verano, de 16 a 29 °C", nota: "Días largos hasta las 10 de la noche; conviene comprar antes de que empiece la temporada alta." },
  { n: 7, slug: "julio", nombre: "julio", temporada: "alta", desde: 1599, clima: "verano caluroso, de 19 a 33 °C", nota: "Vacaciones en Perú y en Europa a la vez: es el mes que más rápido se llena." },
  { n: 8, slug: "agosto", nombre: "agosto", temporada: "alta", desde: 1549, clima: "verano, de 19 a 32 °C", nota: "Muchos madrileños salen de vacaciones y la ciudad se vacía; a mediados de mes son las fiestas de La Paloma." },
  { n: 9, slug: "septiembre", nombre: "septiembre", temporada: "media", desde: 1349, clima: "fin del verano, de 15 a 27 °C", nota: "Baja el calor y bajan las tarifas: buen mes para recorrer Madrid y escaparse a Toledo." },
  { n: 10, slug: "octubre", nombre: "octubre", temporada: "baja", desde: 1299, clima: "otoño templado, de 11 a 21 °C", nota: "El 12 de octubre es la Fiesta Nacional de España, con desfile en el Paseo de la Castellana." },
  { n: 11, slug: "noviembre", nombre: "noviembre", temporada: "baja", desde: 1299, clima: "otoño, de 6 a 14 °C", nota: "Temporada baja: hoteles más baratos y los parques con colores de otoño." },
  { n: 12, slug: "diciembre", nombre: "diciembre", temporada: "alta", desde: 1649, clima: "invierno, de 4 a 11 °C", nota: "Luces de Navidad, mercado navideño en la Plaza Mayor y las uvas de Año Nuevo en la Puerta del Sol." },
];

export const AEROLINEAS: Aerolinea[] = [
  { slug: "iberia", nombre: "Iberia", directo: true, ruta: "vuelo directo de unas 12 horas", extra: 60, nota: "Aerolínea de bandera de España: llegas a la Terminal 4 de Barajas.", millas: "Sumas Avios en Iberia Club, de la alianza oneworld." },
  { slug: "air-europa", nombre: "Air Europa", directo: true, ruta: "vuelo directo de unas 12 horas", extra: 0, nota: "Vuelo directo a Barajas, con conexiones a otras ciudades de España en el mismo boleto.", millas: "Sumas millas en SUMA, su programa de viajero frecuente, de la alianza SkyTeam." },
  { slug: "latam", nombre: "LATAM", directo: true, ruta: "vuelo directo de unas 12 horas", extra: 60, nota: "Sale del Jorge Chávez y llega directo a Madrid; también tiene fechas con conexión.", millas: "Sumas millas en LATAM Pass, que también usas en vuelos dentro del Perú." },
  { slug: "plus-ultra", nombre: "Plus Ultra", directo: true, ruta: "vuelo directo de unas 12 horas", extra: 0, nota: "Aerolínea española con vuelo directo y tarifas que suelen estar entre las más bajas." },
  { slug: "avianca", nombre: "Avianca", directo: false, ruta: "con escala en Bogotá", extra: 0, nota: "Conecta en Bogotá: suele tener de las tarifas más bajas del mercado.", millas: "Sumas millas en LifeMiles, de la alianza Star Alliance." },
  { slug: "klm", nombre: "KLM", directo: false, ruta: "con escala en Ámsterdam", extra: 130, nota: "Conecta en Ámsterdam: sirve si quieres conocer Holanda a la ida o a la vuelta.", millas: "Sumas millas en Flying Blue, de la alianza SkyTeam, el mismo programa de Air France." },
  { slug: "air-france", nombre: "Air France", directo: false, ruta: "con escala en París", extra: 190, nota: "Conecta en París-Charles de Gaulle con vuelos frecuentes a Madrid.", millas: "Sumas millas en Flying Blue, de la alianza SkyTeam, el mismo programa de KLM." },
];

// Peruanos entran sin visa hasta 90 días: ninguna duración pasa de 3 meses.
export const DURACIONES: Duracion[] = [
  { slug: "1-semana", nombre: "1 semana", frase: "1 semana en Madrid", dias: 7, extra: 0, consejo: "En una semana ves Madrid con calma y te alcanza para una escapada de un día a Toledo o Segovia." },
  { slug: "10-dias", nombre: "10 días", frase: "10 días en Madrid", dias: 10, extra: 0, consejo: "Con 10 días sumas Barcelona o Sevilla en tren de alta velocidad, a menos de 3 horas de Madrid." },
  { slug: "15-dias", nombre: "15 días", frase: "15 días en Madrid", dias: 15, extra: 0, consejo: "Quince días es lo más pedido: Madrid, dos o tres ciudades de España y vuelta con el mismo boleto." },
  { slug: "3-semanas", nombre: "3 semanas", frase: "3 semanas en Madrid", dias: 21, extra: 0, consejo: "Tres semanas dan para España y un país vecino, como Portugal o Francia, saliendo y volviendo por Madrid." },
  { slug: "1-mes", nombre: "1 mes", frase: "1 mes en Madrid", dias: 30, extra: 40, consejo: "Para un mes conviene una tarifa que permita cambiar la fecha de regreso; te mostramos cuánto cuesta el cambio." },
  { slug: "2-meses", nombre: "2 meses", frase: "2 meses en Madrid", dias: 60, extra: 90, consejo: "Con estadías largas, el regreso debe quedar dentro de los 90 días sin visa; armamos la fecha con margen." },
  { slug: "3-meses", nombre: "3 meses", frase: "3 meses en Madrid", dias: 90, extra: 120, consejo: "Tres meses es el máximo sin visa (90 días en 180): el regreso se fija antes del día 90 para no excederte." },
];

export const PERFILES: Perfil[] = [
  {
    slug: "estudiantes",
    nombre: "Estudiantes",
    sufijo: "para estudiantes",
    corto: "estudiantes",
    foto: "estudiantes",
    consejo: "Para cursos de hasta 90 días viajas como turista; si el estudio dura más, necesitas visado de estudios y el regreso se ajusta a tus fechas de clase.",
    pregunta: { q: "¿Puedo viajar con ida y vuelta si voy a estudiar?", a: "Sí, si el curso dura hasta 90 días. Para estudios más largos necesitas visado de estudios del Consulado de España; con él te armamos el regreso según tus fechas." },
  },
  {
    slug: "en-familia",
    nombre: "En familia",
    sufijo: "en familia",
    corto: "en familia",
    foto: "familia",
    consejo: "Los bebés menores de 2 años viajan en brazos y pagan una fracción; de 2 a 11 años la tarifa cambia según la aerolínea. Te cotizamos por edades.",
    pregunta: { q: "¿Qué necesita un menor que viaja con uno solo de sus padres?", a: "El permiso notarial de viaje firmado por el otro padre (o por ambos si viaja con otra persona). Te decimos qué llevar al aeropuerto." },
  },
  {
    slug: "en-pareja",
    nombre: "En pareja",
    sufijo: "en pareja",
    corto: "en pareja",
    foto: "pareja",
    consejo: "Al comprar juntos pedimos los asientos uno al lado del otro; en vuelos de 12 horas hace la diferencia.",
    pregunta: { q: "¿Podemos sentarnos juntos?", a: "Sí. Al emitir los dos boletos en la misma reserva pedimos asientos juntos; en algunas tarifas elegir asiento tiene un costo y te lo decimos antes." },
  },
  {
    slug: "luna-de-miel",
    nombre: "Luna de miel",
    sufijo: "para luna de miel",
    corto: "luna de miel",
    foto: "pareja",
    consejo: "Madrid más una noche en Toledo o Segovia es una luna de miel corta y sin complicaciones; el atardecer en el Templo de Debod no cuesta nada.",
    pregunta: { q: "¿Pueden sumarme hotel o seguro a los pasajes?", a: "Sí. Te cotizamos los pasajes ida y vuelta y, si quieres, hotel en Madrid y seguro de viaje en la misma conversación." },
  },
  {
    slug: "adultos-mayores",
    nombre: "Adultos mayores",
    sufijo: "para adultos mayores",
    corto: "adultos mayores",
    foto: "familia",
    consejo: "Preferimos vuelo directo y pedimos asistencia en el aeropuerto (silla de ruedas) sin costo, desde el counter hasta el avión.",
    pregunta: { q: "¿Se puede pedir silla de ruedas en el aeropuerto?", a: "Sí, la asistencia a pasajeros con movilidad reducida es gratuita. La pedimos al comprar el pasaje para que te esperen en Lima y en Madrid." },
  },
  {
    slug: "en-grupo",
    nombre: "En grupo",
    sufijo: "en grupo",
    corto: "en grupo",
    foto: "iconos",
    consejo: "Desde 10 pasajeros en el mismo vuelo pedimos tarifa de grupo a la aerolínea: precio para todos y nombres que se confirman después.",
    pregunta: { q: "¿Desde cuántas personas hay tarifa de grupo?", a: "Desde 10 pasajeros que viajan en el mismo vuelo. Separas los cupos y los nombres se entregan más adelante, según las condiciones de la aerolínea." },
  },
  {
    slug: "negocios",
    nombre: "Negocios",
    sufijo: "por negocios",
    corto: "negocios",
    foto: "negocios",
    consejo: "Para reuniones, ferias o congresos de hasta 90 días entras sin visa; lo que no puedes hacer es trabajar. Conviene tarifa con cambio de fecha.",
    pregunta: { q: "¿Necesito visa para una feria o reunión de negocios?", a: "No, si es una visita de hasta 90 días: reuniones, ferias o congresos. Trabajar en España sí requiere visado. Lleva la invitación del evento o de la empresa." },
  },
  {
    slug: "visitar-familia",
    nombre: "Visitar familia",
    sufijo: "para visitar a tu familia",
    corto: "visita familiar",
    foto: "familia",
    consejo: "Si te alojas con tu familiar, en vez de reserva de hotel te pueden pedir la carta de invitación que él tramita en la Policía Nacional en España.",
    pregunta: { q: "¿Qué es la carta de invitación?", a: "Un documento que tu familiar o amigo tramita en una comisaría de la Policía Nacional en España para acreditar que te alojará. Reemplaza a la reserva de hotel." },
  },
  {
    slug: "primer-viaje-a-europa",
    nombre: "Primer viaje a Europa",
    sufijo: "para tu primer viaje a Europa",
    corto: "primer viaje a Europa",
    foto: "escapadas",
    consejo: "Madrid es la mejor puerta de entrada: mismo idioma, vuelo directo desde Lima y trenes a Toledo o Segovia de unos 30 minutos.",
    pregunta: { q: "Es mi primer viaje a Europa: ¿qué tengo que llevar?", a: "Pasaporte vigente, pasaje de regreso, reserva de alojamiento o carta de invitación y dinero para tu estadía. Te mandamos la lista completa por WhatsApp." },
  },
  {
    slug: "viajar-solo",
    nombre: "Viajar solo",
    sufijo: "para viajar solo",
    corto: "viaje solo",
    foto: "iconos",
    consejo: "Viajando solo, un hostal en Sol, Malasaña o Lavapiés te deja a pie de todo; el metro funciona hasta la 1:30 de la mañana.",
    pregunta: { q: "¿Puedo viajar solo con pasaje ida y vuelta?", a: "Sí. Los requisitos son los mismos que para cualquier turista: pasaporte, regreso, alojamiento y dinero para tu estadía. Te ayudamos con cada uno." },
  },
];

// Mismos recargos que /espana/pasajes-* (lib/landings-espana-provincias.ts): tramo nacional en el mismo boleto.
export const CIUDADES: Ciudad[] = [
  { slug: "arequipa", nombre: "Arequipa", recargo: 100, conexion: "vuelo de 1 h 30 min a Lima" },
  { slug: "trujillo", nombre: "Trujillo", recargo: 100, conexion: "vuelo de 1 h 10 min a Lima" },
  { slug: "chiclayo", nombre: "Chiclayo", recargo: 120, conexion: "vuelo de 1 h 30 min a Lima" },
  { slug: "piura", nombre: "Piura", recargo: 140, conexion: "vuelo de 1 h 40 min a Lima" },
  { slug: "cusco", nombre: "Cusco", recargo: 100, conexion: "vuelo de 1 h 20 min a Lima" },
  { slug: "iquitos", nombre: "Iquitos", recargo: 140, conexion: "vuelo de 1 h 50 min a Lima" },
  { slug: "tarapoto", nombre: "Tarapoto", recargo: 120, conexion: "vuelo de 1 h 20 min a Lima" },
  { slug: "tacna", nombre: "Tacna", recargo: 140, conexion: "vuelo de 1 h 40 min a Lima" },
  { slug: "juliaca", nombre: "Juliaca", recargo: 140, conexion: "vuelo de 1 h 40 min a Lima (es el aeropuerto más cercano a Puno)" },
  { slug: "cajamarca", nombre: "Cajamarca", recargo: 140, conexion: "vuelo de 1 h 20 min a Lima" },
];

// Calendario 2027. Semana Santa 2027: Jueves Santo 25 y Viernes Santo 26 de marzo (Pascua el 28).
export const ESPECIALES: Especial[] = [
  { slug: "reyes-magos", nombre: "Reyes Magos", en: "en Reyes Magos", mes: 1, fechas: "el 5 y 6 de enero", extra: 0, foto: "iconos", consejo: "La cabalgata de Reyes recorre el centro de Madrid la tarde del 5 de enero; el 6 es feriado en España." },
  { slug: "rebajas-de-enero", nombre: "Rebajas de enero", en: "en las rebajas de enero", mes: 1, fechas: "desde el 7 de enero", extra: 0, foto: "iconos", consejo: "Las rebajas de invierno empiezan después de Reyes: Gran Vía, Preciados y el barrio de Salamanca con descuentos." },
  { slug: "vacaciones-de-verano", nombre: "Vacaciones de verano", en: "en vacaciones de verano", mes: 2, fechas: "de enero a marzo de 2027", extra: 0, foto: "iconos", consejo: "Durante el verano peruano Madrid está en invierno: lleva abrigo. Febrero suele estar más barato que enero." },
  { slug: "semana-santa", nombre: "Semana Santa", en: "en Semana Santa", mes: 3, fechas: "del 21 al 28 de marzo de 2027", extra: 150, foto: "semana-santa", consejo: "Jueves y Viernes Santo son feriados en Perú y en España: con pocos días libres armas un viaje largo. Se llena rápido." },
  { slug: "primavera", nombre: "Primavera", en: "en primavera", mes: 4, fechas: "de abril a junio de 2027", extra: 0, foto: "verano", consejo: "Es la temporada con la tarifa más baja del año comprando con anticipación, y con el mejor clima para caminar." },
  { slug: "san-isidro", nombre: "San Isidro", en: "en San Isidro", mes: 5, fechas: "alrededor del 15 de mayo de 2027", extra: 0, foto: "iconos", consejo: "Las fiestas del patrón de Madrid traen verbenas en la pradera de San Isidro, chotis y conciertos gratis." },
  { slug: "verano-europeo", nombre: "Verano europeo", en: "en el verano europeo", mes: 7, fechas: "de junio a agosto de 2027", extra: 0, foto: "verano", consejo: "Es temporada alta en Europa: la tarifa sube cada semana que pasa, así que conviene comprar con meses de anticipación." },
  { slug: "fiestas-patrias", nombre: "Fiestas Patrias", en: "en Fiestas Patrias", mes: 7, fechas: "alrededor del 28 y 29 de julio de 2027", extra: 100, foto: "verano", consejo: "Los feriados de julio coinciden con el verano europeo: es la fecha más pedida del año desde Lima." },
  { slug: "vacaciones-de-medio-ano", nombre: "Vacaciones de medio año", en: "en vacaciones de medio año", mes: 7, fechas: "en la segunda quincena de julio de 2027", extra: 50, foto: "familia", consejo: "Las vacaciones escolares de julio permiten viajar en familia; salir la primera semana suele costar menos." },
  { slug: "navidad", nombre: "Navidad", en: "en Navidad", mes: 12, fechas: "del 20 al 26 de diciembre", extra: 150, foto: "navidad", consejo: "Madrid se ilumina desde fines de noviembre y el mercado navideño de la Plaza Mayor abre todo diciembre." },
  { slug: "ano-nuevo", nombre: "Año Nuevo", en: "en Año Nuevo", mes: 12, fechas: "del 28 de diciembre al 2 de enero", extra: 150, foto: "navidad", consejo: "Las doce uvas en la Puerta del Sol son la tradición más famosa de España; la plaza se llena desde temprano." },
];

export const PROMOS: Promo[] = [
  { slug: "compra-anticipada", nombre: "Compra anticipada", sello: "Compra anticipada", frase: "en compra anticipada", extra: 0, gancho: "El que compra antes paga menos: con 3 a 6 meses de anticipación accedes a las tarifas más bajas del año." },
  { slug: "salidas-proximas", nombre: "Salidas próximas", sello: "Salidas próximas", frase: "para salir pronto", extra: 250, gancho: "¿Viajas en las próximas semanas? Revisamos los asientos que quedan en todas las aerolíneas y te damos la mejor opción del día." },
  { slug: "con-maleta", nombre: "Con maleta de 23 kg", sello: "Con maleta incluida", frase: "con maleta de 23 kg", extra: 60, gancho: "Tarifa con una maleta de 23 kg en bodega, además del equipaje de mano. Sin sorpresas en el counter." },
  { slug: "tarifa-ligera", nombre: "Tarifa ligera", sello: "Solo equipaje de mano", frase: "en tarifa ligera", extra: 0, gancho: "La tarifa más baja: viajas con equipaje de mano y, si luego quieres maleta, se agrega antes del vuelo." },
  { slug: "vuelo-directo", nombre: "Vuelo directo", sello: "Sin escalas", frase: "en vuelo directo", extra: 60, directo: true, gancho: "Unas 12 horas de Lima a Madrid sin bajarte del avión: lo más cómodo para niños y adultos mayores." },
  { slug: "con-escala", nombre: "Con escala", sello: "Con escala, más barato", frase: "con escala", extra: 0, directo: false, gancho: "Con una escala la tarifa suele bajar; te decimos cuánto dura cada conexión antes de comprar." },
  { slug: "con-seguro-de-viaje", nombre: "Con seguro de viaje", sello: "Pasaje + seguro", frase: "con seguro de viaje", extra: 50, gancho: "Pasajes ida y vuelta y seguro de viaje para Europa en una sola cotización y un solo pago." },
];
