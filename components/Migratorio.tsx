import Image from "next/image";
import Link from "next/link";
import { buildWaUrl } from "@/lib/contacto";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import FlagIcon from "@/components/icons/FlagIcon";
import NotaPrecio from "@/components/NotaPrecio";

export default function Migratorio() {
  const waUrlPromo = buildWaUrl({
    categoria: "europa",
    destino: "Madrid / Europa",
    tipo: "Paquete Migratorio",
    precioUSD: 799,
    mensajePersonalizado:
      "¡Hola! Quiero más información del paquete migratorio a Europa desde $799.",
    refWeb: "citylandtravel.com [Portada · Paquete Migratorio $799]",
  });

  return (
    <section id="migra" className="py-14 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-900 via-[#0a1628] to-slate-900 text-white shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Izquierda */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-amber-400/15 border border-amber-400/35 px-3.5 py-1.5 rounded-full text-xs font-extrabold text-amber-300 mb-4 w-fit">
              <FlagIcon pais="España" className="w-4 h-3" />
              <FlagIcon pais="Italia" className="w-4 h-3" />
              <FlagIcon pais="Francia" className="w-4 h-3" />
              <span>Especialistas en España, Italia y Francia</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.04] mb-3">
              PAQUETE MIGRATORIO A EUROPA{" "}
              <span className="text-amber-400">SOLO IDA DESDE $799 USD</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-200 mb-6 max-w-2xl leading-relaxed">
              Incluye <strong className="text-amber-300">5 cosas</strong>: tu pasaje de ida emitido, una reserva del vuelo de regreso, reserva de hotel confirmada, seguro médico de 30.000€ y check-in 24h antes. Separa hoy con un{" "}
              <strong className="text-white">adelanto</strong>.
            </p>

            {/* Las 4 escalas de precio según fecha estilo tarifas de aerolínea */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-7">
              <div className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl p-3 transition-all hover:-translate-y-0.5">
                <span className="text-[10px] font-extrabold uppercase text-emerald-300 block">
                  Plan Promo · Anticipado
                </span>
                <span className="text-xl font-extrabold tabular-nums text-white">
                  <span className="text-[11px] font-bold text-slate-300 mr-1">Desde</span>$799
                </span>
                <span className="text-[11px] text-slate-300 block">
                  Feb – May · Menor inicial
                </span>
              </div>
              <div className="relative bg-amber-400/20 hover:bg-amber-400/25 border-2 border-amber-400 rounded-xl p-3 transition-all hover:-translate-y-0.5 shadow-lg shadow-amber-500/10">
                <span className="text-[10px] font-extrabold uppercase text-amber-300 block">
                  Plan Smart · Más elegido
                </span>
                <span className="text-xl font-extrabold tabular-nums text-white">
                  <span className="text-[11px] font-bold text-slate-300 mr-1">Desde</span>$799
                </span>
                <span className="text-[11px] text-amber-200 block">
                  Jun / Sep–Nov · Asesoría 1 a 1
                </span>
              </div>
              <div className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl p-3 transition-all hover:-translate-y-0.5">
                <span className="text-[10px] font-extrabold uppercase text-sky-300 block">
                  Plan Plus · Próximo
                </span>
                <span className="text-xl font-extrabold tabular-nums text-white">
                  <span className="text-[11px] font-bold text-slate-300 mr-1">Desde</span>$899
                </span>
                <span className="text-[11px] text-slate-300 block">
                  Salidas cercanas / conexión
                </span>
              </div>
              <div className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl p-3 transition-all hover:-translate-y-0.5">
                <span className="text-[10px] font-extrabold uppercase text-purple-300 block">
                  Plan Full 23 kg
                </span>
                <span className="text-xl font-extrabold tabular-nums text-white">
                  <span className="text-[11px] font-bold text-slate-300 mr-1">Desde</span>$999
                </span>
                <span className="text-[11px] text-slate-300 block">
                  Alta + Bodega 23 kg
                </span>
              </div>
            </div>
            <NotaPrecio oscuro className="-mt-4 mb-6" />

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={waUrlPromo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-pulse shimmer-effect inline-flex items-center justify-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-6 py-3.5 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer shadow-lg"
              >
                <WhatsAppIcon size={16} />
                <span>Cotizar por WhatsApp</span>
              </a>

              <Link
                href="/espana"
                className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-3.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all"
              >
                <FlagIcon pais="España" className="w-3.5 h-2.5" />
                <span>España</span>
              </Link>

              <Link
                href="/italia"
                className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-3.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all"
              >
                <FlagIcon pais="Italia" className="w-3.5 h-2.5" />
                <span>Italia</span>
              </Link>

              <Link
                href="/francia"
                className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-3.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all"
              >
                <FlagIcon pais="Francia" className="w-3.5 h-2.5" />
                <span>Francia</span>
              </Link>
            </div>
          </div>

          {/* Derecha */}
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] w-full overflow-hidden">
            <Image
              src="/images/espana/palacio-real.jpg"
              alt="Paquete Migratorio a Europa desde $799 USD (solo ida) - Cityland Travel"
              fill
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
