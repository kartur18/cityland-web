import Link from "next/link";
import { Check } from "lucide-react";
import { BotonWhatsApp, CONTENEDOR_VAC } from "@/components/vacaciones/Portada";
import type { Destino } from "@/lib/vacaciones/tipos";

// Una sola franja con lo que el cliente necesita saber antes de escribir: qué incluye, qué pide el viaje y cómo se reserva.
export function Resumen({ destino }: { destino: Destino }) {
  const bloques = [
    { titulo: "Incluye", items: destino.incluye },
    { titulo: "Para viajar", items: destino.requisitos.slice(0, 2) },
    { titulo: "Cómo reservar", items: ["Nos escribes por WhatsApp", "Te enviamos opciones y precio final", "Separas con un adelanto"] },
  ];
  return (
    <section className="bg-[#f4f7fb] py-10">
      <div className={`${CONTENEDOR_VAC} grid gap-4 md:grid-cols-3`}>
        {bloques.map((b) => (
          <div key={b.titulo} className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="text-base font-extrabold text-[#0a1628]">{b.titulo}</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {b.items.map((x) => (
                <li key={x} className="flex gap-2">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Preguntas({ preguntas, titulo = "Preguntas frecuentes" }: { preguntas: { q: string; a: string }[]; titulo?: string }) {
  return (
    <section className="py-10">
      <div className={CONTENEDOR_VAC}>
        <h2 className="text-2xl font-extrabold tracking-tight text-[#0a1628]">{titulo}</h2>
        <div className="mt-4 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {preguntas.map((p) => (
            <details key={p.q} className="group">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[15px] font-bold text-[#0a1628]">
                {p.q}
                <span aria-hidden="true" className="text-2xl font-light text-[#2563eb] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-slate-600">{p.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Cierre({ titulo, texto, wa }: { titulo: string; texto: string; wa: string }) {
  return (
    <section className="px-4 pb-10">
      <div className="mx-auto grid max-w-6xl items-center gap-5 rounded-3xl bg-[#0a1628] p-6 text-white md:grid-cols-[1fr_auto] md:p-8">
        <div>
          <h2 className="text-balance text-2xl font-extrabold leading-tight">{titulo}</h2>
          <p className="mt-1 text-white/80">{texto}</p>
        </div>
        <BotonWhatsApp href={wa} texto="Cotizar ahora" />
      </div>
    </section>
  );
}

// Enlaces discretos al pie: ayudan a Google a encontrar las demás páginas sin distraer al cliente.
export function Enlaces({ grupos }: { grupos: { titulo: string; enlaces: { href: string; texto: string }[] }[] }) {
  const visibles = grupos.filter((g) => g.enlaces.length);
  if (!visibles.length) return null;
  return (
    <section className="border-t border-slate-200 py-4">
      <details className={`${CONTENEDOR_VAC} group`}>
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-extrabold text-slate-700">
          Más páginas de este destino
          <span className="text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true">▼</span>
        </summary>
      <div className="mt-3 grid gap-5 text-sm sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((g) => (
          <nav key={g.titulo} aria-label={g.titulo}>
            <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-500">{g.titulo}</h2>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {g.enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="inline-flex min-h-[32px] items-center text-slate-600 hover:text-[#2563eb] hover:underline">
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      </details>
    </section>
  );
}
