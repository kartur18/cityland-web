import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Plane, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { buildWaUrl, EMPRESA_RUC } from "@/components/constantes";
import { formatoUSD } from "@/lib/formato-precio";
import {
  capitalizarTexto,
  formatoTituloCorto,
  obtenerCategorias,
  obtenerPaquetes,
  type CategoriaHub,
  type PaqueteMegaTravel,
} from "@/lib/megatravel/catalogo";

export default function HubInternacional({
  categoriaActual,
  paquetes,
}: {
  categoriaActual?: CategoriaHub;
  paquetes: PaqueteMegaTravel[];
}) {
  const categorias = obtenerCategorias();
  const totalCatalogo = obtenerPaquetes().length;
  const ruta = categoriaActual
    ? `/viajes-internacionales/${categoriaActual.slug}`
    : "/viajes-internacionales";

  const titulo = categoriaActual
    ? categoriaActual.titulo
    : "Viajes Internacionales y Circuitos 2x1 desde Perú";
  const subtitulo = categoriaActual
    ? categoriaActual.subtitulo
    : "Paquetes internacionales seleccionados para viajeros de Perú: ofertas 2x1, Europa, Turquía, Dubái, Caribe y Asia con salidas confirmadas.";

  const waHub = buildWaUrl({
    categoria:
      categoriaActual?.slug === "europa"
        ? "europa"
        : categoriaActual?.slug === "caribe-punta-cana"
        ? "caribe"
        : "general",
    mensajePersonalizado: categoriaActual
      ? `¡Hola Cityland Travel! Vi la sección *${categoriaActual.titulo}* y quiero asesoría para elegir un paquete.`
      : "¡Hola Cityland Travel! Vi sus Viajes Internacionales y quiero cotizar un circuito o paquete 2x1.",
    refWeb: `citylandtravel.com${ruta}`,
  });

  return (
    <>
      <Navbar />

      <main className="bg-slate-50 min-h-screen pb-24 md:pb-16">
        {/* Hero Hub */}
        <section className="bg-gradient-to-br from-[#0a1628] via-[#132544] to-[#0d1f3c] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-600 text-white text-xs font-semibold uppercase tracking-wide">
              {categoriaActual ? categoriaActual.badge : "Catálogo Internacional"}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-3 max-w-3xl leading-tight">
              {titulo}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 mt-3 max-w-2xl leading-relaxed">
              {subtitulo}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={waHub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors"
              >
                <WhatsAppIcon size={18} />
                Cotizar con un asesor
              </a>
              <span className="text-xs text-slate-300">
                Agencia formal en Lima · RUC {EMPRESA_RUC}
              </span>
            </div>
          </div>
        </section>

        {/* Navegación Hub & Spoke por categorías (sin scroll horizontal feo ni etiquetas repetidas) */}
        <section className="bg-white border-b border-slate-200 shadow-2xs">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center gap-2">
            <Link
              href="/viajes-internacionales"
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                !categoriaActual
                  ? "bg-[#0a1628] text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Todos ({totalCatalogo})
            </Link>
            {categorias.map((c) => {
              const activo = categoriaActual?.slug === c.slug;
              return (
                <Link
                  key={c.slug}
                  href={`/viajes-internacionales/${c.slug}`}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    activo
                      ? "bg-[#0a1628] text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {c.nombreCorto}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Grilla de paquetes */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paquetes.map((p) => {
              const nombre = formatoTituloCorto(p.titulo);
              const rutaPaq = `/viajes-internacionales/paquete/${p.slug}`;
              const waPaq = buildWaUrl({
                categoria: p.categorias.includes("europa") ? "europa" : "general",
                mensajePersonalizado: `¡Hola Cityland Travel! Quiero cotizar *${nombre}* (${p.dias} días · Desde ${formatoUSD(p.precioUsd)} USD · Cód. ${p.codigo}).`,
                refWeb: `citylandtravel.com${rutaPaq}`,
              });

              const esDestacado = p.etiqueta === "2x1" || p.etiqueta === "Top Ventas";

              return (
                <article
                  key={p.codigo}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300 transition-[border-color,box-shadow]"
                >
                  {/* Imagen 16:9 limpia — sin badges superpuestos encima del título del banner */}
                  <Link href={rutaPaq} className="relative aspect-video w-full bg-slate-100 overflow-hidden block">
                    <Image
                      src={p.imagenUrl || p.flyerUrl}
                      alt={nombre}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </Link>

                  <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                              esDestacado
                                ? "bg-red-50 text-red-700 border border-red-200/70"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {p.etiqueta}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium">
                            {p.dias} días
                          </span>
                        </div>
                        <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                          {p.codigo}
                        </span>
                      </div>

                      <Link href={rutaPaq}>
                        <h2 className="text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors line-clamp-2">
                          {nombre}
                        </h2>
                      </Link>

                      <div className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                        <p className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden />
                          <span className="truncate">{p.ciudades.slice(0, 4).join(" · ")}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Plane className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden />
                          <span>{p.notaTarifa}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden />
                          <span className="truncate">{capitalizarTexto(p.salidas)}</span>
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs text-slate-500">Por persona desde</span>
                        <span className="text-xl font-extrabold text-[#0a1628] tabular-nums">
                          {formatoUSD(p.precioUsd)} <span className="text-xs font-semibold text-slate-500">USD</span>
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          href={rutaPaq}
                          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors"
                        >
                          Ver itinerario
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden />
                        </Link>
                        <a
                          href={waPaq}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                        >
                          <WhatsAppIcon size={14} />
                          Cotizar
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat
        href={waHub}
        titulo="Viajes Internacionales"
        subtitulo={categoriaActual ? categoriaActual.nombreCorto : "Ofertas 2x1 y Circuitos"}
      />
    </>
  );
}
