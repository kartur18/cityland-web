"use client";

import Image from "next/image";
import Link from "next/link";
import CotizadorHorizontal from "@/components/CotizadorHorizontal";

const ACCESOS_RAPIDOS = [
  { label: "Madrid Solo Ida desde $799", href: "/paquetes-migratorios", destacado: true },
  { label: "Vuelos Lima – Madrid desde $1,150", href: "/lima-madrid" },
  { label: "Vacaciones Todo Incluido", href: "/vacaciones" },
  { label: "Italia & Francia", href: "/italia" },
];

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-sky-50 via-white to-white text-[#0a1628] border-b border-slate-200/70">
      {/* Banner Panorámico Luminoso Estilo Aerolínea (LATAM / Iberia) */}
      <div className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-18">
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/images/espana/gran-via-metropolis.jpg"
            alt="Cityland Travel - Vuelos y paquetes desde Lima a Europa y el Caribe"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-sky-50/75 via-white/85 to-white" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-xs px-3.5 py-1.5 rounded-full text-xs font-bold text-[#0a1628] mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span>Salidas confirmadas desde Lima · Separa hoy con un adelanto</span>
          </div>

          <h1 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl lg:text-[64px] text-[#0a1628] leading-[1.02] tracking-tight mb-4 max-w-4xl mx-auto">
            Tu próximo viaje a Europa y el Caribe{" "}
            <span className="text-red-600">empieza aquí.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            Paquetes migratorios desde <strong className="text-[#0a1628]">$799 USD</strong>, vuelos ida y vuelta y resorts Todo Incluido con emisión <strong className="text-[#0a1628]">PNR verificable</strong>.
          </p>

          {/* Buscador / Cotizador Horizontal Único (Estilo Booking / Despegar) */}
          <div className="text-left animate-fade-up delay-100">
            <CotizadorHorizontal origen="Buscador Portada" />
          </div>

          {/* Accesos rápidos de intención de compra */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 animate-fade-up delay-200">
            {ACCESOS_RAPIDOS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-bold px-3.5 py-2 rounded-full transition-all ${
                  item.destacado
                    ? "bg-red-600 hover:bg-red-700 text-white shadow-sm"
                    : "bg-white hover:bg-slate-100 border border-slate-200 text-[#0a1628] shadow-xs"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
