import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Plane } from "lucide-react";
import { formatoUSD } from "@/lib/formato-precio";
import {
  formatoTituloCorto,
  obtenerCategorias,
  obtenerPaquetes,
} from "@/lib/megatravel/catalogo";

export default function SeccionHomeInternacionales() {
  const destacados = obtenerPaquetes().slice(0, 6);
  const categorias = obtenerCategorias().slice(0, 6);

  return (
    <section className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-semibold uppercase tracking-wide">
              2x1 y Circuitos 2026–2027
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1628] tracking-tight mt-2.5">
              Viajes Internacionales y Ofertas 2x1 desde Perú
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Programas confirmados con itinerario día por día, hoteles y asesoría directa desde Lima.
            </p>
          </div>
          <Link
            href="/viajes-internacionales"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0a1628] hover:bg-[#162544] text-white text-xs font-semibold transition-colors shrink-0 self-start sm:self-auto"
          >
            Ver los 183 programas
            <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>

        {/* Enlaces rápidos por categoría Hub & Spoke */}
        <div className="flex flex-wrap gap-2 mb-7">
          {categorias.map((c) => (
            <Link
              key={c.slug}
              href={`/viajes-internacionales/${c.slug}`}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-100 transition-colors"
            >
              {c.nombreCorto}
            </Link>
          ))}
        </div>

        {/* Top 6 destacados */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destacados.map((p) => {
            const nombre = formatoTituloCorto(p.titulo);
            const ruta = `/viajes-internacionales/paquete/${p.slug}`;
            return (
              <Link
                key={p.codigo}
                href={ruta}
                className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300 transition-[border-color,box-shadow] flex flex-col"
              >
                <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={p.imagenUrl || p.flyerUrl}
                    alt={nombre}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-red-50 text-red-700 border border-red-200/70 text-[11px] font-semibold">
                        {p.etiqueta}
                      </span>
                      <span className="text-[11px] text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden />
                        {p.dias} días
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors line-clamp-1">
                      {nombre}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <Plane className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden />
                      <span className="truncate">{p.notaTarifa}</span>
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-baseline justify-between">
                    <span className="text-xs text-slate-500">Por persona desde</span>
                    <span className="text-lg font-extrabold text-[#0a1628] tabular-nums">
                      {formatoUSD(p.precioUsd)} <span className="text-xs font-semibold text-slate-500">USD</span>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
