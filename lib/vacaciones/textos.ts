import { MESES_VAC, textoNoches } from "@/lib/vacaciones/comun";
import { desdeDestino, FACTOR, precioHotel } from "@/lib/vacaciones/precios";
import { formatoUSD } from "@/lib/formato-precio";
import { PROVINCIAS } from "@/lib/landings-espana-provincias";
import { CIUDADES as CIUDADES_LM } from "@/lib/lima-madrid/datos";
import type { Destino, Hotel, PaginaVacaciones, Temporada } from "@/lib/vacaciones/tipos";

const mayus = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const nombreMes = (m: number) => MESES_VAC[m - 1];

// «Punta Cana todo incluido» en las playas del hub; el resto lleva solo su nombre.
export const nombreProducto = (d: Destino) => (d.grupo === "todo-incluido" ? `${d.nombre} todo incluido` : d.nombre);

export function nochesDe(p: PaginaVacaciones): number {
  return p.noches ?? p.especial?.nochesSugeridas ?? 4;
}

export function temporadaDe(p: PaginaVacaciones): Temporada | undefined {
  return p.especial?.temporada ?? (p.mes ? p.destino.meses[p.mes - 1].temporada : undefined);
}

// Hoteles que se muestran: el elegido primero; si hay perfil, los que encajan con él.
export function hotelesDe(p: PaginaVacaciones): Hotel[] {
  const d = p.destino;
  if (p.hotel) return [p.hotel, ...d.hoteles.filter((h) => h !== p.hotel && h.estrellas === p.hotel!.estrellas)].slice(0, 4);
  if (p.estrellas) return d.hoteles.filter((h) => h.estrellas === p.estrellas);
  const lista = p.perfil ? d.hoteles.filter((h) => h.perfiles.includes(p.perfil!.id)) : d.hoteles;
  return (lista.length >= 2 ? lista : d.hoteles).slice(0, 6);
}

export function desdePagina(p: PaginaVacaciones): number {
  const c = { noches: nochesDe(p), mes: p.mes, temporada: p.especial?.temporada, ciudad: p.ciudad };
  return p.hotel ? precioHotel(p.hotel, p.destino, c) : desdeDestino(p.destino, c, hotelesDe(p));
}

// «Sunscape Coco Punta Cana» ya dice el destino; «Oasis Palm» necesita «, Cancún».
const conDestino = (hotel: string, destino: string) => (hotel.includes(destino) ? hotel : `${hotel}, ${destino}`);

// H1: corto y con la búsqueda exacta.
export function h1De(p: PaginaVacaciones): string {
  const d = p.destino;
  const nom = nombreProducto(d);
  const mes = p.mes && !p.especial ? ` en ${nombreMes(p.mes)}` : "";
  const desde = p.ciudad ? ` saliendo de ${p.ciudad.nombre}` : "";
  const noches = p.noches ? ` ${textoNoches(p.noches).replace(" / ", " y ")}` : "";
  switch (p.clase) {
    case "hub":
      return d.grupo === "todo-incluido" ? `Paquetes ${nom}` : `Paquetes a ${d.nombre}`;
    case "hotel":
    case "hotel-mes":
    case "hotel-noches":
      return `${conDestino(p.hotel!.nombre, d.nombre)}${noches}${mes}`;
    case "hotel-perfil":
      return `${conDestino(p.hotel!.nombre, d.nombre)} ${p.perfil!.sufijo}`;
    case "estrellas":
    case "estrellas-mes":
    case "estrellas-noches":
      return `${nom} con hotel ${p.estrellas} estrellas${noches}${mes}`;
    case "especial-perfil":
      return `${p.perfil!.frase(nom)} en ${p.especial!.nombre}`;
    case "especial":
      return `${nom} en ${p.especial!.nombre}`;
    case "perfil":
    case "mes-perfil":
    case "perfil-noches":
    case "ciudad-perfil":
      return `${p.perfil!.frase(nom)}${noches}${mes}${desde}`;
    default:
      return `Paquete a ${nom}${noches}${mes}${desde}`;
  }
}

// Título SEO (≤ 60): búsqueda + precio desde + marca si entra.
export function tituloDe(p: PaginaVacaciones): string {
  const precio = ` desde ${formatoUSD(desdePagina(p))}`;
  let h = h1De(p);
  if (h.length + precio.length > 62) h = h.replace(" todo incluido", "");
  if (h.length + precio.length > 62) h = h.replace(/^Paquetes? a /, "");
  // Hoteles de nombre largo: el destino ya va en el H1 y la descripción; el precio no se debe cortar.
  if (h.length + precio.length > 62) h = h.replace(`, ${p.destino.nombre}`, "");
  if (h.length + precio.length > 62) h = h.replace(/ \d+ días y (\d+ noches)/, " $1");
  // «con vuelo» separa estas páginas de los paquetes solo en destino y es como busca la gente.
  const base = h + (h.length + precio.length + 10 <= 60 ? " con vuelo" : "") + precio;
  return base.length <= 44 ? `${base} | Cityland Travel` : base;
}

export function descripcionDe(p: PaginaVacaciones): string {
  const d = p.destino;
  const n = nochesDe(p);
  const vuelo = p.ciudad ? `vuelo desde ${p.ciudad.nombre} (conexión en Lima)` : "vuelo desde Lima";
  const incluye = d.hoteles.some((h) => h.todoIncluido) ? `${vuelo}, hotel, traslados` : `${vuelo}, hotel con desayuno, traslados`;
  // El precio va adelante: Google corta cerca de 155 caracteres y no debe perderse.
  const base = `${mayus(h1De(p))}: desde ${formatoUSD(desdePagina(p))} por persona, ${textoNoches(n)} con ${incluye}`;
  const hotel = d.hoteles.some((h) => h.todoIncluido) ? "hotel" : "hotel con desayuno";
  const corto = `${mayus(h1De(p))}: desde ${formatoUSD(desdePagina(p))} por persona, ${textoNoches(n)} con vuelo, ${hotel} y traslados.`;
  const opciones = [`${base} y asistencia. Cotiza por WhatsApp.`, `${base.replace(/, traslados$/, " y traslados")}. Cotiza por WhatsApp.`, `${corto} Cotiza por WhatsApp.`, corto];
  return opciones.find((x) => x.length <= 158) ?? opciones[opciones.length - 1];
}

const lista = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} y ${xs[xs.length - 1]}` : xs[0] ?? "");

// Entrada armada con todo lo que cambia en cada página (hotel, mes, estrellas, noches, perfil, ciudad).
export function introDe(p: PaginaVacaciones): string {
  const d = p.destino;
  const partes: string[] = [];
  if (p.hotel) partes.push(`${p.hotel.nombre} (${p.hotel.estrellas}★, ${p.hotel.zona}): ${p.hotel.nota}.`);
  if (p.especial) partes.push(`Viaja ${p.especial.fechas}. ${p.especial.consejo}`);
  else if (p.mes) {
    const m = d.meses[p.mes - 1];
    partes.push(`En ${nombreMes(p.mes)}, ${d.nombre} tiene ${m.temp}. ${m.nota}`);
  }
  if (p.estrellas) partes.push(`Hoteles de ${p.estrellas} estrellas en ${d.nombre}: ${hotelesDe(p).map((h) => (h.nombre.includes(h.zona) ? h.nombre : `${h.nombre} en ${h.zona}`)).join("; ")}.`);
  if (p.noches) {
    // Lo que alcanza a conocerse según los días: una salida por cada noche después de la segunda.
    const k = Math.max(1, Math.min(d.imperdibles.length, p.noches - 2));
    const si = d.imperdibles.slice(0, k).map((x) => x.nombre), no = d.imperdibles.slice(k).map((x) => x.nombre);
    partes.push(`En ${textoNoches(p.noches)} te da tiempo para ${lista(si)}${no.length ? `; ${lista(no)} ${no.length > 1 ? "quedan" : "queda"} para un viaje más largo` : ", y te quedan días libres para descansar"}.`);
  }
  if (p.perfil) partes.push(p.perfil.consejo);
  if (p.ciudad) {
    // Aeropuerto y tiempo de vuelo a Lima: los mismos datos verificados de /espana y /lima-madrid.
    const prov = PROVINCIAS.find((x) => x.slug === p.ciudad!.slug);
    const lm = CIUDADES_LM.find((x) => x.slug === p.ciudad!.slug);
    const sale = prov ? `Sales del ${prov.aeropuerto} (${prov.codigo}) de ${p.ciudad.nombre}` : `Sales de ${p.ciudad.nombre}`;
    partes.push(`${sale}${lm ? `, con un ${lm.conexion},` : ","} conectas el mismo día y sigues a ${d.nombre}; el tramo nacional ya va en el precio.`);
  }
  if (!partes.length) partes.push(d.resumen);
  return partes.join(" ");
}

// Cómo sale el «desde»: el hotel más barato de la página, sus noches, la temporada y el tramo nacional.
export function desgloseVac(p: PaginaVacaciones): string {
  const d = p.destino;
  const n = nochesDe(p);
  const c = { noches: n, mes: p.mes, temporada: p.especial?.temporada, ciudad: p.ciudad };
  const h = p.hotel ?? hotelesDe(p).reduce((a, b) => (precioHotel(b, d, c) < precioHotel(a, d, c) ? b : a));
  const temporada = temporadaDe(p) ?? "baja";
  const partes = [`${p.hotel ? "el hotel parte" : `sale del ${h.nombre}, que parte`} de ${formatoUSD(h.precio4n)} con 4 noches en temporada baja`];
  const dif = n - 4;
  if (dif) partes.push(`${dif > 0 ? `${dif === 1 ? "la noche extra suma" : `las ${dif} noches extra suman`}` : "una noche menos resta"} ${formatoUSD(Math.abs(dif) * h.noche)}`);
  const cuando = p.especial ? p.especial.nombre : p.mes ? nombreMes(p.mes) : "";
  if (temporada !== "baja") partes.push(`${cuando} es temporada ${temporada} y sube ${Math.round((FACTOR[temporada] - 1) * 100)} %`);
  else if (cuando) partes.push(`${cuando} es temporada baja, sin recargo`);
  if (p.ciudad) partes.push(`el tramo ${p.ciudad.nombre}–Lima ida y vuelta suma ${formatoUSD(p.ciudad.recargo)}`);
  // En la página de un hotel sin ajustes, el desglose solo repetiría el precio.
  return p.hotel && partes.length === 1 ? "" : ` Se arma así: ${lista(partes)}.`;
}

// «Qué incluye» con lo de esta página: ciudad de salida, noches y régimen de los hoteles que se muestran.
function incluyeDe(p: PaginaVacaciones): string[] {
  const n = nochesDe(p);
  const hoteles = p.hotel ? [p.hotel] : hotelesDe(p).slice(0, 3);
  const regimen = hoteles.every((h) => h.todoIncluido) ? "todo incluido" : hoteles.some((h) => h.todoIncluido) ? "con desayuno o todo incluido, según el hotel" : "con desayuno";
  return p.destino.incluye.map((x) => {
    if (x === "Vuelo ida y vuelta desde Lima" && p.ciudad) return `Vuelo ida y vuelta desde ${p.ciudad.nombre} (con conexión en Lima)`;
    if (!x.startsWith("Hotel")) return x;
    return `${n} noches en ${p.hotel ? p.hotel.nombre : "hotel"} (${regimen})`;
  });
}

export function preguntasDe(p: PaginaVacaciones): { q: string; a: string }[] {
  const d = p.destino;
  const n = nochesDe(p);
  const desde = formatoUSD(desdePagina(p));
  const preguntas = [
    {
      q: `¿Cuánto cuesta un paquete a ${d.nombre}${p.mes ? ` en ${nombreMes(p.mes)}` : ""}?`,
      a: `Desde ${desde} por persona en habitación doble, ${textoNoches(n)} con vuelo${p.ciudad ? ` desde ${p.ciudad.nombre}` : " desde Lima"}. El precio final depende de la fecha, el hotel y la tarifa aérea del día; te lo confirmamos antes de que pagues.${desgloseVac(p)}`,
    },
    { q: `¿Qué incluye el paquete?`, a: `${lista(incluyeDe(p).map((x, i) => (i ? x.charAt(0).toLowerCase() + x.slice(1) : x)))}. No incluye: ${lista(d.noIncluye).toLowerCase()}.` },
    { q: `¿Qué necesito para viajar a ${d.nombre} desde el Perú?`, a: d.requisitos.join(" ") },
    { q: `¿Cuántas horas de vuelo son?`, a: `${d.vuelo.horas}, ${d.vuelo.ruta}. Vuelan ${d.vuelo.aerolineas.join(", ")}.` },
    { q: "¿Cómo separo mi viaje?", a: "Cotizas por WhatsApp, eliges hotel y fechas, y separas con un adelanto. El saldo lo pagas antes del viaje; te damos todo por escrito." },
  ];
  return preguntas;
}
