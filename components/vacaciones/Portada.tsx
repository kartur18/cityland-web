import Image from "next/image";
import { Check, Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { Migas } from "@/components/paquetes-armados/Bloques";
import { formatoUSD } from "@/lib/formato-precio";
import type { Foto } from "@/lib/vacaciones/tipos";

export const CONTENEDOR_VAC = "mx-auto w-full max-w-6xl px-4 sm:px-6";

export function BotonWhatsApp({ href, texto = "Cotizar por WhatsApp", claro = false, className = "" }: { href: string; texto?: string; claro?: boolean; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-wa=""
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 text-[15px] font-extrabold shadow-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        claro ? "bg-white text-[#0a1628] focus-visible:outline-white" : "bg-[#15803d] text-white hover:bg-[#166534] focus-visible:outline-[#0a1628]"
      } ${className}`}
    >
      <MessageCircle aria-hidden="true" className="h-5 w-5" />
      {texto}
    </a>
  );
}

interface PropsPortada {
  migas: { nombre: string; href?: string }[];
  etiqueta: string;
  h1: string;
  intro: string;
  desde: number;
  detallePrecio: string;
  incluye: string[];
  foto: Foto;
  wa: string;
}

// Portada: gancho y precio a la izquierda, foto real del destino a la derecha; en celular la foto va arriba.
export default function Portada({ migas, etiqueta, h1, intro, desde, detallePrecio, incluye, foto, wa }: PropsPortada) {
  return (
    <section className="bg-[#eaf1ff] pb-10 pt-5 md:pb-14 md:pt-8">
      <div className={CONTENEDOR_VAC}>
        <Migas items={migas} />
        <div className="mt-4 grid items-center gap-6 md:grid-cols-[1fr_1.05fr] md:gap-10">
          <div className="order-2 md:order-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#e30613]">{etiqueta}</p>
            <h1 className="mt-2 text-balance text-[clamp(28px,4.4vw,44px)] font-extrabold leading-[1.06] tracking-tight text-[#0a1628]">{h1}</h1>
            <p className="mt-4 flex items-baseline gap-2">
              <small className="text-base font-bold text-[#0a1628]">Desde</small>
              <b className="text-[clamp(48px,8vw,72px)] font-extrabold leading-none tracking-tighter text-[#0a1628]">{formatoUSD(desde)}</b>
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-600">{detallePrecio}</p>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-[#0a1628]">
              {incluye.map((x) => (
                <li key={x} className="inline-flex items-center gap-1.5">
                  <Check aria-hidden="true" className="h-4 w-4 text-[#16a34a]" />
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600">{intro}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <BotonWhatsApp href={wa} />
              <a href="#hoteles" className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#0a1628] underline underline-offset-4">
                Ver hoteles y precios
              </a>
            </div>
            {/* Lo que destraba la consulta: respuesta rápida y precio confirmado antes de pagar. */}
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] font-semibold text-slate-600">
              <li className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="h-4 w-4 text-[#2563eb]" />
                Lunes a sábado, de 9:00 a. m. a 7:00 p. m.
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#2563eb]" />
                Precio final por escrito antes de pagar
              </li>
            </ul>
          </div>
          <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-3xl bg-slate-300 shadow-[0_34px_60px_-32px_rgba(10,22,40,0.6)] md:order-2 md:aspect-auto md:h-[400px]">
            <Image src={foto.src} alt={foto.alt} fill preload fetchPriority="high" sizes="(min-width: 768px) 50vw, 92vw" className="object-cover" />
            <span className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-3 py-1.5 text-[13px] font-bold text-[#0a1628]">{foto.alt}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Titulo({ etiqueta, titulo, id }: { etiqueta: string; titulo: string; id?: string }) {
  return (
    <div id={id} className="scroll-mt-20">
      <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2563eb]">{etiqueta}</p>
      <h2 className="mt-1 text-balance text-2xl font-extrabold tracking-tight text-[#0a1628] sm:text-3xl">{titulo}</h2>
    </div>
  );
}
