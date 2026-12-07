import Image from "next/image";
import { CalendarDays, Check, Clock, Plane } from "lucide-react";
import { Migas } from "@/components/paquetes-armados/Bloques";
import { BotonWhatsApp, CONTENEDOR_VAC } from "@/components/vacaciones/Portada";
import { formatoUSD } from "@/lib/formato-precio";
import type { FotoLM } from "@/lib/lima-madrid/fotos";
import type { Estilo } from "@/lib/lima-madrid/tipos";

export interface PropsPortadaLM {
  estilo: Estilo;
  migas: { nombre: string; href?: string }[];
  sello: string;
  h1: string;
  intro: string;
  desde: number;
  chips: string[];
  urgencia: string;
  foto: FotoLM;
  wa: string;
  // Para el boleto y el calendario.
  origen: string;
  aerolinea?: string;
  tarifa: string;
  mes?: string;
  temporada?: string;
}

const NOTA = "Por persona · ida y vuelta · clase económica · tarifa referencial";

function Precio({ desde, claro = false }: { desde: number; claro?: boolean }) {
  return (
    <div className="mt-4">
      <p className="flex items-baseline gap-2">
        <small className={`text-base font-bold ${claro ? "text-white" : "text-[#0a1628]"}`}>Desde</small>
        <b className={`text-[clamp(52px,9vw,80px)] font-extrabold leading-none tracking-tighter ${claro ? "text-white" : "text-[#e30613]"}`}>{formatoUSD(desde)}</b>
      </p>
      <p className={`mt-1 text-sm font-semibold ${claro ? "text-white/80" : "text-slate-600"}`}>{NOTA}</p>
    </div>
  );
}

function Texto({ p, claro = false }: { p: PropsPortadaLM; claro?: boolean }) {
  const tinta = claro ? "text-white" : "text-[#0a1628]";
  return (
    <>
      <span className="inline-flex rounded-full bg-[#e30613] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-white">{p.sello}</span>
      <h1 className={`mt-3 text-balance text-[clamp(28px,4.6vw,48px)] font-extrabold leading-[1.05] tracking-tight ${tinta}`}>{p.h1}</h1>
      <Precio desde={p.desde} claro={claro} />
      <ul className={`mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold ${tinta}`}>
        {p.chips.map((x) => (
          <li key={x} className="inline-flex items-center gap-1.5">
            <Check aria-hidden="true" className="h-4 w-4 text-[#22c55e]" />
            {x}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <BotonWhatsApp href={p.wa} texto="Cotizar mi pasaje" />
        <a href="#meses" className={`inline-flex min-h-[44px] items-center text-sm font-bold underline underline-offset-4 ${tinta}`}>
          Ver precios por mes
        </a>
      </div>
      <p className={`mt-4 flex items-start gap-2 rounded-xl px-3 py-2 text-sm font-bold ${claro ? "bg-white/15 text-white" : "bg-[#fff1f2] text-[#9f1239]"}`}>
        <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
        {p.urgencia}
      </p>
      {/* El detalle va después del botón: en celular se ven precio y botón sin bajar. */}
      <p className={`mt-4 max-w-xl text-[15px] leading-relaxed ${claro ? "text-white/85" : "text-slate-600"}`}>{p.intro}</p>
    </>
  );
}

function Foto({ foto, className }: { foto: FotoLM; className: string }) {
  return (
    <div className={`relative overflow-hidden bg-slate-300 ${className}`}>
      <Image src={foto.src} alt={foto.alt} fill priority fetchPriority="high" sizes="(min-width: 768px) 50vw, 92vw" className="object-cover" />
      <span className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-3 py-1.5 text-[13px] font-bold text-[#0a1628]">{foto.alt}</span>
    </div>
  );
}

// Boleto: tarjeta tipo pase de abordar con la ruta, la aerolínea y la tarifa.
function Boleto({ p }: { p: PropsPortadaLM }) {
  const fila = (k: string, v: string) => (
    <div>
      <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{k}</dt>
      <dd className="text-sm font-extrabold text-[#0a1628]">{v}</dd>
    </div>
  );
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-[0_34px_60px_-32px_rgba(10,22,40,0.55)]">
      <Foto foto={p.foto} className="aspect-[16/8]" />
      <div className="flex items-center justify-between gap-3 px-6 pt-5">
        <div>
          <p className="text-4xl font-extrabold tracking-tight text-[#0a1628]">LIM</p>
          <p className="text-xs font-semibold text-slate-500">{p.origen === "Lima" ? "Lima" : `${p.origen} vía Lima`}</p>
        </div>
        <div className="flex flex-1 items-center gap-2 text-[#2563eb]">
          <span className="h-px flex-1 border-t-2 border-dashed border-[#2563eb]/40" />
          <Plane aria-hidden="true" className="h-6 w-6" />
          <span className="h-px flex-1 border-t-2 border-dashed border-[#2563eb]/40" />
        </div>
        <div className="text-right">
          <p className="text-4xl font-extrabold tracking-tight text-[#0a1628]">MAD</p>
          <p className="text-xs font-semibold text-slate-500">Madrid-Barajas</p>
        </div>
      </div>
      <dl className="mx-6 mt-4 grid grid-cols-3 gap-3 border-t-2 border-dashed border-slate-200 py-4">
        {fila("Aerolínea", p.aerolinea ?? "La mejor del día")}
        {fila("Tarifa", p.tarifa)}
        {fila("Desde", formatoUSD(p.desde))}
      </dl>
    </div>
  );
}

// Calendario: la foto con el mes y la temporada encima.
function Calendario({ p }: { p: PropsPortadaLM }) {
  return (
    <div className="relative">
      <Foto foto={p.foto} className="aspect-[4/3] rounded-3xl md:aspect-auto md:h-[430px]" />
      <div className="absolute -top-3 right-4 w-36 overflow-hidden rounded-2xl bg-white text-center shadow-xl">
        <p className="flex items-center justify-center gap-1 bg-[#e30613] py-1.5 text-xs font-extrabold uppercase tracking-wide text-white">
          <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
          Viaja en
        </p>
        <p className="px-2 pt-2 text-2xl font-extrabold capitalize text-[#0a1628]">{p.mes}</p>
        <p className="pb-3 text-xs font-bold text-slate-500">{p.temporada}</p>
      </div>
    </div>
  );
}

// Ruta: de la ciudad del cliente a Lima y a Madrid, en un solo boleto.
function Ruta({ p }: { p: PropsPortadaLM }) {
  const paradas = [p.origen, "Lima", "Madrid"];
  return (
    <div className="overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/20">
      <ol className="flex items-start justify-between gap-2 px-6 py-6 text-white">
        {paradas.map((x, i) => (
          <li key={x} className="flex flex-1 flex-col items-center text-center">
            <span className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-extrabold ${i === 2 ? "bg-[#e30613]" : "bg-white text-[#0f3b57]"}`}>{i + 1}</span>
            <span className="mt-2 text-sm font-extrabold">{x}</span>
          </li>
        ))}
      </ol>
      <p className="px-6 pb-5 text-center text-sm font-semibold text-white/80">Un solo boleto: si el vuelo nacional se atrasa, la conexión queda protegida.</p>
      <Foto foto={p.foto} className="aspect-[16/8]" />
    </div>
  );
}

// Cuatro portadas distintas según la familia de la página, para que las hermanas no parezcan copias.
export default function PortadaLM(p: PropsPortadaLM) {
  if (p.estilo === "foto") {
    return (
      <section className="relative isolate overflow-hidden bg-[#0a1628]">
        <Image src={p.foto.src} alt={p.foto.alt} fill priority fetchPriority="high" sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[#0a1628]/55" />
        <div className={`${CONTENEDOR_VAC} py-8 md:py-14`}>
          <div className="[&_a]:text-white/80 [&_nav]:text-white/70">
            <Migas items={p.migas} />
          </div>
          <div className="mt-5 max-w-2xl rounded-3xl bg-[#0a1628]/45 p-5 backdrop-blur-[2px] md:p-7">
            <Texto p={p} claro />
          </div>
        </div>
      </section>
    );
  }
  const fondo = p.estilo === "ruta" ? "bg-[#0f3b57]" : p.estilo === "boleto" ? "bg-[#eaf1ff]" : "bg-white";
  const claro = p.estilo === "ruta";
  return (
    <section className={`${fondo} pb-10 pt-5 md:pb-14 md:pt-8`}>
      <div className={CONTENEDOR_VAC}>
        <div className={claro ? "[&_a]:text-white/80 [&_nav]:text-white/70" : ""}>
          <Migas items={p.migas} />
        </div>
        <div className="mt-5 grid items-center gap-8 md:grid-cols-[1fr_1fr] md:gap-10">
          <div className="order-2 md:order-1">
            <Texto p={p} claro={claro} />
          </div>
          <div className="order-1 md:order-2">
            {p.estilo === "boleto" ? <Boleto p={p} /> : p.estilo === "calendario" ? <Calendario p={p} /> : <Ruta p={p} />}
          </div>
        </div>
      </div>
    </section>
  );
}
