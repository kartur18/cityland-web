// Auditoría de las superlandings /lima-madrid: cantidad, URL y títulos únicos, precios en rango y textos sin voseo.
import { todasLasPaginasLM, rutaLM, paginasLiberadasLM } from "../lib/lima-madrid/paginas";
import { h1LM, tituloLM, descripcionLM, desdeLM, frasesLM, preguntasLM } from "../lib/lima-madrid/textos";

const ps = todasLasPaginasLM();
const fallas: string[] = [];
const rutas = new Set<string>(), titulos = new Map<string, string>(), h1s = new Set<string>();
for (const p of ps) {
  const r = rutaLM(p), t = tituloLM(p), h = h1LM(p), d = descripcionLM(p), precio = desdeLM(p);
  if (rutas.has(r)) fallas.push(`URL repetida ${r}`);
  rutas.add(r);
  if (titulos.has(t)) fallas.push(`Título repetido ${t} (${r} y ${titulos.get(t)})`);
  titulos.set(t, r);
  if (h1s.has(h)) fallas.push(`H1 repetido ${h}`);
  h1s.add(h);
  if (!/^\/lima-madrid(\/[a-z0-9-]+)?$/.test(r)) fallas.push(`URL rara ${r}`);
  if (precio < 999 || precio > 2400) fallas.push(`Precio fuera de rango ${precio} ${r}`);
  if (t.length > 80) fallas.push(`Título largo (${t.length}) ${t}`);
  if (d.length > 200) fallas.push(`Descripción larga (${d.length}) ${r}`);
  const texto = [h, t, d, ...frasesLM(p), ...preguntasLM(p).flatMap((q) => [q.q, q.a])].join(" ");
  if (/\b(tenés|podés|querés|sabés|mirá|escribí|elegí|consultá|cotizá|separá|reservá|viajá)\b/i.test(texto)) fallas.push(`Voseo en ${r}`);
  if (/undefined|NaN|null/.test(texto)) fallas.push(`Texto roto en ${r}`);
}
const porClase = ps.reduce<Record<string, number>>((a, p) => ((a[p.clase] = (a[p.clase] ?? 0) + 1), a), {});
const largos = [...titulos.keys()].map((t) => t.length);
console.log({ total: ps.length, tandas: Math.max(...ps.map((p) => p.tanda)), liberadasHoy: paginasLiberadasLM().length, liberadas16dic: paginasLiberadasLM("2026-12-16").length, tituloMax: Math.max(...largos), tituloProm: Math.round(largos.reduce((a, b) => a + b, 0) / largos.length) });
console.log(porClase);
for (const i of [0, 1, 20, 70, 400, 1200, 2000, 2999]) console.log(rutaLM(ps[i]), "|", tituloLM(ps[i]));
console.log(fallas.length ? fallas.slice(0, 30).join("\n") + `\n${fallas.length} fallas` : "Sin fallas");
process.exit(fallas.length ? 1 : 0);
