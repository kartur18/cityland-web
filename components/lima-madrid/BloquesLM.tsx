import Link from "next/link";
import { Check } from "lucide-react";
import { CONTENEDOR_VAC } from "@/components/vacaciones/Portada";
import { formatoUSD } from "@/lib/formato-precio";

export interface MesPrecio {
  nombre: string;
  precio: number;
  temporada: string;
  href?: string;
  actual: boolean;
}

// Precio desde por mes con las mismas condiciones de la página: el cliente ve al toque cuándo le conviene viajar.
export function PreciosPorMes({ meses, titulo }: { meses: MesPrecio[]; titulo: string }) {
  const min = Math.min(...meses.map((m) => m.precio));
  return (
    <section id="meses" className="scroll-mt-20 py-10">
      <div className={CONTENEDOR_VAC}>
        <h2 className="text-2xl font-extrabold tracking-tight text-[#0a1628] sm:text-3xl">{titulo}</h2>
        <p className="mt-1 text-sm text-slate-600">Ida y vuelta por persona, comprando con anticipación. Toca un mes para ver su oferta.</p>
        <ul className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {meses.map((m) => {
            const barato = m.precio === min;
            const caja = `block rounded-2xl px-3 py-3 text-center ring-1 transition-colors ${
              m.actual ? "bg-[#0a1628] text-white ring-[#0a1628]" : barato ? "bg-[#ecfdf3] ring-[#86efac]" : "bg-white ring-slate-200 hover:ring-[#2563eb]"
            }`;
            const cuerpo = (
              <>
                <span className={`block text-sm font-bold capitalize ${m.actual ? "text-white" : "text-slate-600"}`}>{m.nombre}</span>
                <span className={`block text-lg font-extrabold ${m.actual ? "text-white" : barato ? "text-[#15803d]" : "text-[#0a1628]"}`}>{formatoUSD(m.precio)}</span>
                <span className={`block text-[11px] font-semibold ${m.actual ? "text-white/70" : "text-slate-400"}`}>{barato ? "Más barato" : `Temp. ${m.temporada}`}</span>
              </>
            );
            return (
              <li key={m.nombre}>
                {m.href && !m.actual ? (
                  <Link href={m.href} className={caja}>
                    {cuerpo}
                  </Link>
                ) : (
                  <div className={caja} aria-current={m.actual ? "true" : undefined}>
                    {cuerpo}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// Una franja: qué incluye, qué pide España y cómo se reserva.
export function FranjaLM({ incluye }: { incluye: string[] }) {
  const bloques = [
    { titulo: "Incluye", items: incluye },
    {
      titulo: "Para entrar a España",
      items: ["Sin visa hasta 90 días", "Pasaporte vigente y pasaje de regreso", "Reserva de hotel o carta de invitación"],
    },
    { titulo: "Cómo reservar", items: ["Nos escribes por WhatsApp", "Te mandamos opciones y precio final", "Separas con un adelanto"] },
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

export interface Oferta {
  href: string;
  titulo: string;
  sello: string;
  precio: number;
}

// Tres ofertas cercanas: si esta no calza, el cliente sigue a la siguiente sin volver a buscar.
export function OtrasOfertas({ ofertas }: { ofertas: Oferta[] }) {
  if (!ofertas.length) return null;
  return (
    <section className="py-10">
      <div className={CONTENEDOR_VAC}>
        <h2 className="text-2xl font-extrabold tracking-tight text-[#0a1628]">Más ofertas Lima–Madrid</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {ofertas.map((o) => (
            <li key={o.href}>
              <Link href={o.href} className="flex h-full flex-col rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:ring-[#2563eb]">
                <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#e30613]">{o.sello}</span>
                <span className="mt-1 flex-1 text-[15px] font-bold leading-snug text-[#0a1628]">{o.titulo}</span>
                <span className="mt-3 text-sm font-semibold text-slate-500">
                  Desde <b className="text-xl font-extrabold text-[#0a1628]">{formatoUSD(o.precio)}</b>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
