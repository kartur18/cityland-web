"use client";

import Image from "next/image";
import Link from "next/link";
import { buildWaUrl } from "@/components/constantes";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import FlagIcon from "@/components/icons/FlagIcon";
import CotizadorWhatsApp from "@/components/CotizadorWhatsApp";

export default function Hero() {
  const waEuropa = buildWaUrl({
    categoria: "europa",
    destino: "Madrid / España / Europa",
    tipo: "Paquete Migratorio",
    precioUSD: 799,
    mensajePersonalizado:
      "¡Hola! Quiero cotizar el Paquete Migratorio a Europa (solo ida) desde $799.",
    refWeb: "citylandtravel.com [Portada · Tarjeta Hero]",
  });

  return (
    <section className="relative overflow-hidden bg-[#071426] pt-8 pb-12 sm:pt-12 sm:pb-16 text-white">
      {/* Fondo atmosférico estilo aerolínea con degradado cinematográfico */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <Image
          src="/images/espana/gran-via-metropolis.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071426] via-[#071426]/92 to-[#0b1f3a]/85" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Izquierda: Gancho + Urgencia + Cotizador Flotante */}
          <div className="lg:col-span-7 flex flex-col animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-300 mb-4 w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span>Salidas confirmadas desde Lima · Separa hoy con un adelanto</span>
            </div>

            <h1 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl lg:text-[54px] text-white leading-[1.03] tracking-tight mb-3">
              Vuela a Europa y el Caribe{" "}
              <span className="text-amber-400">al mejor precio desde Lima.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 mb-6 max-w-xl leading-relaxed">
              Paquetes migratorios desde <strong className="text-white">$799 USD</strong>, vuelos I/V y resorts Todo Incluido con emisión <strong className="text-white">PNR verificable</strong>.
            </p>

            <div className="mb-4 max-w-2xl shadow-2xl shadow-black/30 rounded-2xl animate-fade-up delay-100">
              <CotizadorWhatsApp origen="Portada" />
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-semibold text-slate-300">
              <span>✓ RUC 20614914239</span>
              <span>✓ Boleta o Factura SUNAT</span>
              <span>✓ 2 Oficinas en Los Olivos</span>
            </div>
          </div>

          {/* Derecha: Tarjeta Oferta Estrella Estilo Aerolínea */}
          <div className="lg:col-span-5 animate-fade-up delay-200">
            <div className="card-interactive group bg-white text-[#0a1628] rounded-3xl border border-white/20 shadow-2xl shadow-black/40 overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-2 flex items-center justify-between text-[11px] font-black uppercase tracking-wide text-[#071426]">
                <span className="inline-flex items-center gap-1.5">
                  <span>⚡</span>
                  <span>Cupos limitados · Salida desde Lima</span>
                </span>
                <span>#1 Más Pedido</span>
              </div>

              <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-100">
                <Image
                  src="/images/espana/gran-via-metropolis.jpg"
                  alt="Paquete Migratorio a Europa: España, Italia y Francia - Cityland Travel"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md text-[#0a1628] text-[11px] font-extrabold px-3 py-1.5 rounded-full shadow-sm">
                    <FlagIcon pais="España" className="w-3.5 h-2.5" />
                    <FlagIcon pais="Italia" className="w-3.5 h-2.5" />
                    <FlagIcon pais="Francia" className="w-3.5 h-2.5" />
                    <span>España · Italia · Francia</span>
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a1628] mb-2.5">
                  Paquete Migratorio a Europa
                </h2>

                <ul className="space-y-1.5 text-sm text-slate-600 mb-5">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>Pasaje de ida + reserva de retorno</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>Hotel confirmado + seguro médico 30.000€</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>Check-in 24h antes y asesoría migratoria</span>
                  </li>
                </ul>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-red-600 block">
                      Solo ida desde
                    </span>
                    <span className="font-[family-name:var(--font-bebas)] text-3xl sm:text-4xl text-[#0a1628] leading-none">
                      $799 <span className="text-xs font-bold text-slate-500">USD</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href="/paquetes-migratorios"
                      className="text-xs font-bold text-slate-600 hover:text-[#0a1628] px-3 py-2.5 rounded-xl hover:bg-slate-100 transition-colors"
                    >
                      Ver planes
                    </Link>
                    <a
                      href={waEuropa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-wa-pulse shimmer-effect inline-flex items-center justify-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-4 py-3 rounded-xl text-xs sm:text-sm font-extrabold"
                    >
                      <WhatsAppIcon size={16} />
                      <span>Cotizar</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
