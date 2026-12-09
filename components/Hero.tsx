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
    <section className="bg-gradient-to-b from-slate-50 via-white to-white pt-6 pb-10 sm:pt-10 sm:pb-14 border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Izquierda: Propuesta de Valor Clara + Cotizador Completo Arriba */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 mb-3 w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <span>Agencia formal en Lima · RUC 20614914239</span>
            </div>

            <h1 className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl lg:text-[52px] text-[#0a1628] leading-[1.04] tracking-tight mb-3">
              Viaja a Europa y el Caribe{" "}
              <span className="text-red-600">con todo resuelto desde Lima.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 mb-6 max-w-xl leading-relaxed">
              Vuelos, paquetes migratorios desde <strong className="text-[#0a1628]">$799</strong> y resorts Todo Incluido. Separa hoy con un adelanto.
            </p>

            <div className="mb-4 max-w-2xl">
              <CotizadorWhatsApp origen="Portada" />
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-semibold text-slate-600">
              <span>✓ Emisión con código PNR</span>
              <span>✓ Boleta o Factura SUNAT</span>
              <span>✓ Oficina física en Los Olivos</span>
            </div>
          </div>

          {/* Derecha: 1 Tarjeta Oferta Estrella Limpia */}
          <div className="lg:col-span-5">
            <div className="group bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/5 overflow-hidden">
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-100">
                <Image
                  src="/images/espana/gran-via-metropolis.jpg"
                  alt="Paquete Migratorio a Europa: España, Italia y Francia - Cityland Travel"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md text-[#0a1628] text-[11px] font-bold px-3 py-1.5 rounded-full shadow-xs">
                    <FlagIcon pais="España" className="w-3.5 h-2.5" />
                    <FlagIcon pais="Italia" className="w-3.5 h-2.5" />
                    <FlagIcon pais="Francia" className="w-3.5 h-2.5" />
                    <span>España · Italia · Francia</span>
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-red-600">
                    Oferta Estrella · Solo Ida
                  </span>
                  <span className="text-[11px] font-bold text-emerald-700">
                    ● Cupos disponibles
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a1628] mb-3">
                  Paquete Migratorio a Europa
                </h2>

                <ul className="space-y-1.5 text-sm text-slate-600 mb-5">
                  <li>✓ Pasaje de ida emitido + reserva de retorno</li>
                  <li>✓ Reserva de hotel + seguro médico 30.000€</li>
                  <li>✓ Check-in 24h antes y asesoría migratoria</li>
                </ul>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 block">
                      Desde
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
                      className="inline-flex items-center justify-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-4 py-3 rounded-xl text-xs sm:text-sm font-extrabold shadow-sm transition-colors"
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
