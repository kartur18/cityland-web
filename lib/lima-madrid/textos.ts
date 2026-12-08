import { formatoUSD } from "@/lib/formato-precio";
import { MESES } from "@/lib/lima-madrid/datos";
import { PROVINCIAS } from "@/lib/landings-espana-provincias";
import { mesDe, precioLM } from "@/lib/lima-madrid/precios";
import type { Estilo, PaginaLM, TemaFoto } from "@/lib/lima-madrid/tipos";

const mayus = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const origenDe = (p: PaginaLM) => p.ciudad?.nombre ?? "Lima";
export const desdeLM = (p: PaginaLM) => precioLM(p);

// Para el título de Google, la promoción en pocas palabras.
const PROMO_CORTA: Record<string, string> = {
  "compra-anticipada": "compra anticipada",
  "salidas-proximas": "salida próxima",
  "con-maleta": "con maleta",
  "tarifa-ligera": "tarifa ligera",
  "vuelo-directo": "directo",
  "con-escala": "con escala",
  "con-seguro-de-viaje": "con seguro",
};

// H1 con la búsqueda exacta: «Pasajes Arequipa Madrid ida y vuelta con Iberia en julio».
export function h1LM(p: PaginaLM, corto = false): string {
  const partes = [
    `Pasajes ${origenDe(p)} Madrid ida y vuelta`,
    p.aerolinea && `con ${p.aerolinea.nombre}`,
    p.promo && (corto ? PROMO_CORTA[p.promo.slug] : p.promo.frase),
    p.duracion && `por ${p.duracion.nombre}`,
    corto ? p.perfil?.corto : p.perfil?.sufijo,
    p.especial ? p.especial.en : p.mes && `en ${p.mes.nombre}`,
  ];
  return partes.filter(Boolean).join(" ");
}

// Título SEO (≤ 66): búsqueda + precio. Se acorta en orden: sin «Pasajes», versión corta y, si no entra, sin precio.
export function tituloLM(p: PaginaLM): string {
  const precio = ` desde ${formatoUSD(desdeLM(p))}`;
  const largo = h1LM(p).replace(/^Pasajes /, "");
  const corto = h1LM(p, true).replace(/^Pasajes /, "");
  const conPrecio = [h1LM(p) + precio, largo + precio, corto + precio];
  // Google muestra unos 60 caracteres: se busca primero la versión con precio que entre completa.
  const base = conPrecio.find((t) => t.length <= 60) ?? conPrecio.find((t) => t.length <= 66) ?? corto;
  return base.length <= 44 ? `${base} | Cityland Travel` : base;
}

const provinciaDe = (slug: string) => PROVINCIAS.find((x) => x.slug === slug);

export function descripcionLM(p: PaginaLM): string {
  const base = `${h1LM(p)}: desde ${formatoUSD(desdeLM(p))} por persona en económica`;
  // Google corta cerca de 155 caracteres: se quitan primero los agregados menos útiles.
  const opciones = [`${base}, tarifa referencial. Cotiza gratis por WhatsApp.`, `${base}, tarifa referencial. Cotiza por WhatsApp.`, `${base}. Cotiza por WhatsApp.`, `${base}.`];
  return opciones.find((x) => x.length <= 158) ?? opciones[opciones.length - 1];
}

// Frases que cambian de verdad en cada página: lo que aporta cada parte de la combinación.
export function frasesLM(p: PaginaLM): string[] {
  const f: string[] = [];
  if (p.especial) f.push(`Viaja ${p.especial.fechas}. ${p.especial.consejo}`);
  else if (p.mes) f.push(`En ${p.mes.nombre}, Madrid está en ${p.mes.clima}. ${p.mes.nota}`);
  if (p.ciudad) {
    // Lo propio de cada ciudad sale de /espana/pasajes-*. En las de 3 partes el consejo se omite: es igual en todas sus hermanas.
    const pr = provinciaDe(p.ciudad.slug);
    f.push(pr ? `Sales del ${pr.aeropuerto} (${pr.codigo}) con un ${p.ciudad.conexion} y conectas con Madrid en el mismo boleto: el tramo nacional ya va en el precio.${p.clase.split("-").length < 3 ? ` ${pr.consejo.d}` : ""}` : `Sales de ${p.ciudad.nombre} con un ${p.ciudad.conexion} y conectas con Madrid en el mismo boleto: el tramo nacional ya va en el precio.`);
  }
  if (p.aerolinea) f.push(`${p.aerolinea.nombre}: ${p.aerolinea.ruta}. ${p.aerolinea.nota}${p.aerolinea.millas ? ` ${p.aerolinea.millas}` : ""}`);
  if (p.promo) f.push(p.promo.gancho);
  if (p.perfil) f.push(p.perfil.consejo);
  if (p.duracion) f.push(p.duracion.consejo);
  if (!f.length) f.push("Comparamos Iberia, Air Europa, LATAM, Plus Ultra, Avianca, KLM y Air France y te mandamos la mejor tarifa del día para tus fechas.");
  return f;
}

// Urgencia honesta: según cuánto falta para el mes de viaje, nunca cupos ni relojes inventados.
export function urgenciaLM(p: PaginaLM, hoy = new Date()): string {
  if (p.promo?.slug === "salidas-proximas") return "Para viajes cercanos las tarifas cambian cada día: escríbenos hoy y te decimos qué asientos quedan.";
  const mes = mesDe(p);
  if (!mes) return "Las tarifas suben a medida que se acerca la fecha. Separa hoy y tu precio ya no sube.";
  const actual = Number(hoy.toLocaleDateString("en-US", { timeZone: "America/Lima", month: "numeric" }));
  const faltan = (mes.n - actual + 12) % 12;
  if (faltan <= 1) return `${mayus(mes.nombre)} está cerca y las tarifas suben cada semana: cotiza hoy y separa con un adelanto.`;
  if (faltan === 2) return `Faltan unos 2 meses para ${mes.nombre}: todavía hay tarifas bajas, pero son las primeras que se agotan.`;
  return `Faltan ${faltan} meses para ${mes.nombre}: es el mejor momento para comprar. Separa hoy y tu precio ya no sube.`;
}

const mesesMasBaratos = () => {
  const min = Math.min(...MESES.map((m) => m.desde));
  return MESES.filter((m) => m.desde === min).map((m) => m.nombre);
};

// Cómo se llega al «desde»: la tarifa del mes más lo que suma cada parte. Solo si la suma da la cifra exacta.
export function desgloseLM(p: PaginaLM): string {
  const mes = mesDe(p);
  const base = mes ? mes.desde : Math.min(...MESES.map((m) => m.desde));
  const partes: [string, number][] = [
    [p.especial ? `viajar ${p.especial.en}` : "", p.especial?.extra ?? 0],
    [p.ciudad ? `el tramo ${p.ciudad.nombre}–Lima` : "", p.ciudad?.recargo ?? 0],
    [p.aerolinea ? `volar con ${p.aerolinea.nombre}` : "", p.aerolinea?.extra ?? 0],
    [p.promo ? `la tarifa «${p.promo.nombre}»` : "", p.promo?.extra ?? 0],
    [p.duracion ? `un regreso a ${p.duracion.nombre}` : "", p.duracion?.extra ?? 0],
  ];
  const suman = partes.filter(([t, n]) => t && n > 0);
  const total = base + suman.reduce((a, [, n]) => a + n, 0);
  if (!suman.length || total !== desdeLM(p)) return "";
  const lista = suman.map(([t, n]) => `${t} suma ${formatoUSD(n)}`);
  const y = lista.length > 1 ? `${lista.slice(0, -1).join(", ")} y ${lista[lista.length - 1]}` : lista[0];
  const sinExtra = partes.filter(([t, n]) => t && n === 0).map(([t]) => t);
  return ` Se arma así: Lima–Madrid ${mes ? `en ${mes.nombre}` : "en el mes más barato"} parte de ${formatoUSD(base)}; ${y}.${sinExtra.length ? ` ${mayus(sinExtra.join(" y "))} no cambia el precio.` : ""}`;
}

// Preguntas propias de cada parte de la combinación, en orden de importancia.
function preguntasPropias(p: PaginaLM): { q: string; a: string }[] {
  const l: { q: string; a: string }[] = [];
  if (p.perfil) l.push(p.perfil.pregunta);
  if (p.especial) l.push({ q: `¿Con cuánta anticipación compro para ${p.especial.nombre}?`, a: `${p.especial.consejo} Lo ideal es comprar con 3 a 6 meses de anticipación.` });
  if (p.ciudad) {
    const pr = provinciaDe(p.ciudad.slug);
    l.push(pr?.faqExtra ?? { q: `¿Hay vuelos directos de ${p.ciudad.nombre} a Madrid?`, a: `No. Todos los vuelos a España salen de Lima: desde ${p.ciudad.nombre} tomas un ${p.ciudad.conexion} y sigues a Madrid en el mismo boleto, con la conexión protegida.` });
  }
  if (p.aerolinea) l.push({ q: `¿${p.aerolinea.nombre} vuela directo de Lima a Madrid?`, a: `${p.aerolinea.directo ? "Sí" : "No"}: ${p.aerolinea.ruta}. ${p.aerolinea.nota}` });
  if (p.duracion) l.push({ q: `¿Qué conviene para ${p.duracion.frase}?`, a: `${p.duracion.consejo} Sin visa puedes quedarte hasta 90 días dentro de cualquier período de 180.` });
  if (p.promo) l.push({ q: `¿Qué tiene la tarifa «${p.promo.nombre}»?`, a: p.promo.gancho });
  if (p.mes) l.push({ q: `¿Cómo es Madrid en ${p.mes.nombre}?`, a: `${mayus(p.mes.clima)}. ${p.mes.nota}` });
  l.push({ q: "¿Cuál es el mes más barato para viajar a Madrid?", a: `Comprando con anticipación, ${mesesMasBaratos().join(", ")}. Julio, agosto y diciembre son los más caros.` });
  return l;
}

export function preguntasLM(p: PaginaLM): { q: string; a: string }[] {
  const propias = preguntasPropias(p);
  // La de requisitos solo entra en las páginas de una sola parte: en las demás, la franja «Para entrar a España» ya lo dice.
  const requisitos = {
    q: "¿Qué piden en España a los peruanos?",
    a: "Los peruanos entran sin visa hasta 90 días. Pueden pedirte pasaporte vigente, pasaje de regreso, reserva de alojamiento o carta de invitación y dinero para tu estadía. La decisión final es de la autoridad de frontera.",
  };
  const segunda = p.clase.includes("-") ? propias[1] : requisitos;
  return [
    {
      q: `¿Cuánto cuesta el pasaje ${origenDe(p)} Madrid ida y vuelta${p.mes ? ` en ${p.mes.nombre}` : ""}?`,
      a: `Desde ${formatoUSD(desdeLM(p))} por persona en clase económica.${desgloseLM(p)} Es una tarifa referencial: el precio final depende de la fecha, la aerolínea y los asientos del día; te lo confirmamos por escrito antes de que pagues.`,
    },
    propias[0],
    segunda,
    { q: "¿Cómo separo mi pasaje?", a: "Nos escribes por WhatsApp, te mandamos opciones con aerolínea, horarios y equipaje, y separas con un adelanto. Todo queda por escrito." },
  ];
}

export function chipsLM(p: PaginaLM): string[] {
  return [
    p.ciudad ? `${p.ciudad.nombre} · Lima · Madrid` : "Lima ⇄ Madrid",
    p.aerolinea ? p.aerolinea.nombre : p.promo?.slug === "vuelo-directo" ? "Vuelo directo" : "7 aerolíneas",
    p.promo?.slug === "con-maleta" ? "Maleta de 23 kg" : p.promo?.slug === "con-seguro-de-viaje" ? "Seguro de viaje" : "Clase económica",
    p.duracion ? p.duracion.nombre : "Ida y vuelta",
  ];
}

export function etiquetaLM(p: PaginaLM): string {
  if (p.promo) return p.promo.sello;
  // El nombre de la fecha y el mes ya salen en la portada: la etiqueta suma un dato nuevo.
  if (p.especial) return `Viaja ${p.especial.fechas}`;
  if (p.mes) return p.mes.clima.charAt(0).toUpperCase() + p.mes.clima.slice(1);
  if (p.aerolinea) return p.aerolinea.directo ? "Vuelo directo" : p.aerolinea.ruta;
  return "Oferta ida y vuelta";
}

// La familia de la página decide cómo se ve la portada.
export function estiloLM(p: PaginaLM): Estilo {
  const primera = p.clase.split("-")[0];
  if (primera === "mes" || primera === "especial") return "calendario";
  if (primera === "promo" || primera === "aerolinea") return "boleto";
  if (primera === "ciudad") return "ruta";
  return "foto";
}

export function temaFotoLM(p: PaginaLM): TemaFoto {
  if (p.especial) return p.especial.foto;
  if (p.perfil) return p.perfil.foto;
  const mes = p.mes?.n;
  if (mes === 12) return "navidad";
  if (mes && mes >= 6 && mes <= 8) return "verano";
  if (p.aerolinea || p.promo) return "vuelo";
  if (p.duracion && p.duracion.dias >= 10) return "escapadas";
  return "iconos";
}
