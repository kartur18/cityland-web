// Cuánto se parecen las páginas hermanas: texto propio (H1, intro, preguntas) comparado por pares de palabras.
import { paginasLiberadasLM, todasLasPaginasLM } from "../lib/lima-madrid/paginas";
import { frasesLM, h1LM, preguntasLM } from "../lib/lima-madrid/textos";
const texto = (p: ReturnType<typeof todasLasPaginasLM>[number]) => [h1LM(p), ...frasesLM(p), ...preguntasLM(p).flatMap((q) => [q.q, q.a])].join(" ").toLowerCase();
const pares = (s: string) => { const w = s.split(/\W+/u).filter(Boolean); return new Set(w.slice(1).map((x, i) => w[i] + " " + x)); };
for (const [nombre, lista] of [["tanda 1", paginasLiberadasLM()], ["las 3000", todasLasPaginasLM()]] as const) {
  const muestra = lista.filter((_, i) => i % Math.ceil(lista.length / 250) === 0).map((p) => pares(texto(p)));
  let max = 0, suma = 0, n = 0;
  for (let i = 0; i < muestra.length; i++) for (let j = i + 1; j < muestra.length; j++) {
    const a = muestra[i], b = muestra[j]; let c = 0; a.forEach((x) => b.has(x) && c++);
    const sim = c / (a.size + b.size - c); max = Math.max(max, sim); suma += sim; n++;
  }
  console.log(nombre, "páginas", muestra.length, "parecido promedio", (suma / n).toFixed(2), "máximo", max.toFixed(2));
}
