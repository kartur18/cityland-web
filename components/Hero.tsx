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
    <section className="relative bg-[#071426] text-white">
      {/* Banner Panorámico con Fotografía Real */}
      <div className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24">
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/images/espana/gran-via-metropolis.jpg"
            alt="Cityland Travel - Vuelos y paquetes desde Lima a Europa y el Caribe"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#071426]/85 via-[#071426]/80 to-[#071426]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-300 mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>Salidas confirmadas desde Lima · Separa hoy con un adelanto</span>
          </div>

          <h1 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-6xl lg:text-[64px] text-white leading-[1.02] tracking-tight mb-4 max-w-4xl mx-auto">
            Tu próximo viaje a Europa y el Caribe{" "}
            <span className="text-amber-400">empieza aquí.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto mb-8 leading-relaxed">
            Paquetes migratorios desde <strong className="text-white">$799 USD</strong>, vuelos ida y vuelta y resorts Todo Incluido con emisión <strong className="text-white">PNR verificable</strong>.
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
                    ? "bg-amber-400 hover:bg-amber-300 text-[#071426] shadow-sm"
                    : "bg-white/10 hover:bg-white/20 border border-white/15 text-white"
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
