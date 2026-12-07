// Parecido de cada página con su hermana más cercana (misma clase): detecta casi-copias que Google no indexaría.
import { todasLasPaginasLM } from "../lib/lima-madrid/paginas";
import { frasesLM, h1LM, preguntasLM } from "../lib/lima-madrid/textos";
const ps = todasLasPaginasLM();
const texto = (p: (typeof ps)[number]) => [h1LM(p), ...frasesLM(p), ...preguntasLM(p).flatMap((q) => [q.q, q.a])].join(" ").toLowerCase();
const pares = (s: string) => { const w = s.split(/\W+/u).filter(Boolean); return new Set(w.slice(1).map((x, i) => w[i] + " " + x)); };
const sets = ps.map((p) => pares(texto(p)));
const porClase = new Map<string, number[]>();
ps.forEach((p, i) => porClase.set(p.clase, [...(porClase.get(p.clase) ?? []), i]));
const vecina = new Array(ps.length).fill(0), quien = new Array(ps.length).fill(-1);
for (const idx of porClase.values()) for (let x = 0; x < idx.length; x++) for (let y = x + 1; y < idx.length; y++) {
  const a = sets[idx[x]], b = sets[idx[y]]; let c = 0; a.forEach((k) => b.has(k) && c++);
  const s = c / (a.size + b.size - c);
  if (s > vecina[idx[x]]) { vecina[idx[x]] = s; quien[idx[x]] = idx[y]; }
  if (s > vecina[idx[y]]) { vecina[idx[y]] = s; quien[idx[y]] = idx[x]; }
}
const tramos = [0.5, 0.6, 0.7, 0.8, 0.9];
console.log(tramos.map((t) => `>${t}: ${vecina.filter((v) => v > t).length}`).join(" · "));
const porC = new Map<string, number[]>();
ps.forEach((p, i) => vecina[i] > 0.8 && porC.set(p.clase, [...(porC.get(p.clase) ?? []), i]));
for (const [c, l] of porC) console.log(c, l.length, "ej:", ps[l[0]].variante, "≈", ps[quien[l[0]]].variante, vecina[l[0]].toFixed(2));
