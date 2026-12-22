import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, CheckCircle2, Clock, MapPin, Plane, ShieldCheck, XCircle, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { buildWaUrl, EMPRESA_DIRECCION, EMPRESA_RUC } from "@/lib/contacto";
import { formatoUSD } from "@/lib/formato-precio";
import { URL_BASE_SEO, optimizarMetaDescriptionSEO, optimizarMetaTitleSEO } from "@/lib/seo-arquitectura";
import { safeJsonLd } from "@/lib/seguridad-http";
import {
  buscarCategoria,
  formatoTituloCorto,
  paquetesRelacionados,
  type PaqueteMegaTravel,
} from "@/lib/megatravel/catalogo";
import { AcordeonItinerario, MediaPaquete } from "./AcordeonItinerario";

const rutaPaquete = (slug: string) => `/viajes-internacionales/paquete/${slug}`;

export function metadataPaqueteMegaTravel(p: PaqueteMegaTravel): Metadata {
  const nombre = formatoTituloCorto(p.titulo);
  const url = `${URL_BASE_SEO}${rutaPaquete(p.slug)}`;
  const precio = formatoUSD(p.precioUsd);
  const title = optimizarMetaTitleSEO(`${nombre}: ${p.dias} días desde ${precio} | Cityland Travel`);
  const description = optimizarMetaDescriptionSEO(
    `${nombre} (${p.dias} días / ${p.noches} noches) visitando ${p.ciudades.slice(0, 5).join(", ")}. ${p.notaTarifa}. Desde ${precio} USD por persona en Cityland Travel Perú.`
  );

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: "Cityland Travel",
      locale: "es_PE",
      images: p.imagenUrl ? [{ url: p.imagenUrl, alt: nombre }] : undefined,
    },
  };
}

export default function LandingPaquete({ paquete: p }: { paquete: PaqueteMegaTravel }) {
  const nombre = formatoTituloCorto(p.titulo);
  const ruta = rutaPaquete(p.slug);
  const url = `${URL_BASE_SEO}${ruta}`;
  const precio = formatoUSD(p.precioUsd);
  const categoriaPrincipal = p.categorias[0] ? buscarCategoria(p.categorias[0]) : undefined;
  const relacionados = paquetesRelacionados(p, 3);

  const wa = buildWaUrl({
    categoria: p.categorias.includes("europa") ? "europa" : p.categorias.includes("caribe-punta-cana") ? "caribe" : "general",
    mensajePersonalizado: `¡Hola Cityland Travel! Quiero cotizar y separar cupo para *${nombre}* (${p.dias} días / ${p.noches} noches · Desde ${precio} USD · Cód. ${p.codigo}).`,
    refWeb: `citylandtravel.com${ruta}`,
  });

  const faqs = [
    {
      q: "¿El precio incluye boletos aéreos desde Lima?",
      a: p.incluyeVuelo
        ? `Sí, este programa incluye boletos aéreos ida y vuelta según las condiciones del paquete (${p.notaTarifa}).`
        : "No, esta tarifa corresponde a los servicios terrestres en destino. En Cityland Travel te cotizamos los vuelos desde Lima al mejor precio del día para armar tu paquete completo.",
    },
    {
      q: "¿El precio publicado es por persona?",
      a: `Sí. La tarifa desde ${precio} USD es por persona en acomodación habitación doble (${p.notaTarifa}). Sujeta a disponibilidad y fecha de salida.`,
    },
    {
      q: "¿Cómo separo mi cupo desde Perú?",
      a: "Escríbenos directo por WhatsApp con el botón de esta página. Te confirmamos disponibilidad en la fecha que buscas, revisamos requisitos migratorios y separas con un adelanto formal con boleta o factura (RUC 20614914239).",
    },
    {
      q: "¿Necesito visa para viajar desde Perú?",
      a: "Depende del destino y de tu pasaporte. Al escribirnos por WhatsApp te confirmamos en minutos los requisitos migratorios, vacunas o visas vigentes para tu fecha de viaje.",
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: URL_BASE_SEO },
          { "@type": "ListItem", position: 2, name: "Viajes Internacionales", item: `${URL_BASE_SEO}/viajes-internacionales` },
          ...(categoriaPrincipal
            ? [{ "@type": "ListItem", position: 3, name: categoriaPrincipal.titulo, item: `${URL_BASE_SEO}/viajes-internacionales/${categoriaPrincipal.slug}` }]
            : []),
          { "@type": "ListItem", position: categoriaPrincipal ? 4 : 3, name: nombre, item: url },
        ],
      },
      {
        "@type": ["Product", "TouristTrip"],
        name: `${nombre} (${p.dias} días)`,
        sku: p.codigo,
        description: `${p.dias} días y ${p.noches} noches por ${p.ciudades.join(", ")}. ${p.notaTarifa}.`,
        image: p.imagenUrl ? [p.imagenUrl] : undefined,
        brand: { "@type": "Brand", name: "Cityland Travel" },
        offers: {
          "@type": "Offer",
          price: String(p.precioUsd),
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <Navbar />

      <main className="bg-slate-50 min-h-screen pb-24 md:pb-16">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-1.5 text-xs text-slate-500 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-slate-900 transition-colors">Inicio</Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden />
            <Link href="/viajes-internacionales" className="hover:text-slate-900 transition-colors">Viajes Internacionales</Link>
            {categoriaPrincipal && (
              <>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden />
                <Link href={`/viajes-internacionales/${categoriaPrincipal.slug}`} className="hover:text-slate-900 transition-colors">
                  {categoriaPrincipal.badge}
                </Link>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden />
            <span className="text-slate-800 font-medium truncate">{nombre}</span>
          </div>
        </div>

        {/* Hero de Conversión Directa */}
        <section className="bg-gradient-to-br from-[#0a1628] via-[#132544] to-[#0d1f3c] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-600 text-white text-xs font-semibold uppercase tracking-wide">
                  {p.etiqueta}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-slate-200 text-xs font-medium">
                  <Clock className="w-3.5 h-3.5" aria-hidden />
                  {p.dias} días · {p.noches} noches
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-medium">
                  <Plane className="w-3.5 h-3.5" aria-hidden />
                  {p.incluyeVuelo ? "Incluye vuelos" : "Solo terrestre (+ vuelo opcional)"}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {nombre}
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                Recorre <span className="font-semibold text-white">{p.ciudades.slice(0, 6).join(", ")}</span>
                {p.ciudades.length > 6 ? ` y ${p.ciudades.length - 6} destinos más` : ""}. Asesoría personalizada desde Lima con respaldo formal.
              </p>

              {/* Caja de precio y CTA directo */}
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-300 font-medium">
                    Tarifa por persona desde
                  </p>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                      {precio}
                    </span>
                    <span className="text-sm font-semibold text-emerald-300">USD</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">{p.notaTarifa} · Cód. {p.codigo}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg shadow-emerald-950/40 transition-colors"
                  >
                    <WhatsAppIcon size={18} />
                    Separar cupo / Cotizar
                  </a>
                  <a
                    href="#itinerario"
                    className="inline-flex items-center justify-center px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
                  >
                    Ver itinerario
                  </a>
                </div>
              </div>
            </div>

            {/* Imagen Hero */}
            <div className="lg:col-span-5">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900">
                <Image
                  src={p.imagenUrl || p.flyerUrl}
                  alt={`${nombre} - Cityland Travel`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Barra de datos clave */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-5 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 text-[#0a1628]">
                <Clock className="w-4 h-4" aria-hidden />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">Duración</p>
                <p className="text-sm font-semibold text-slate-900">{p.dias} días / {p.noches} noches</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 text-[#0a1628]">
                <MapPin className="w-4 h-4" aria-hidden />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">Ciudades</p>
                <p className="text-sm font-semibold text-slate-900">{p.ciudades.length} paradas clave</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 text-[#0a1628]">
                <Calendar className="w-4 h-4" aria-hidden />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">Salidas</p>
                <p className="text-sm font-semibold text-slate-900 line-clamp-2">{p.salidas}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0 text-emerald-700">
                <ShieldCheck className="w-4 h-4" aria-hidden />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">Respaldo</p>
                <p className="text-sm font-semibold text-slate-900">RUC {EMPRESA_RUC}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contenido principal: Video/Flyer + Sticky Sidebar */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-10">
            {/* Video de Itinerario / Flyer oficial */}
            <MediaPaquete
              titulo={nombre}
              imagenUrl={p.imagenUrl}
              flyerUrl={p.flyerUrl}
              videoItinerarioUrl={p.videoItinerarioUrl}
              reelUrl={p.reelUrl}
            />

            {/* Qué incluye / Qué no incluye */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden />
                  Qué incluye el programa
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {p.incluye.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-slate-400 shrink-0" aria-hidden />
                  Qué no incluye
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {p.noIncluye.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Itinerario día por día */}
            <div id="itinerario" className="scroll-mt-24">
              <div className="mb-4">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Itinerario día por día
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Toca cualquier día para revisar el recorrido detallado de {nombre}.
                </p>
              </div>
              <AcordeonItinerario dias={p.itinerario} />
            </div>

            {/* Preguntas frecuentes */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                Preguntas frecuentes antes de reservar
              </h2>
              <div className="space-y-3">
                {faqs.map((f, idx) => (
                  <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900">{f.q}</h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar de conversión en desktop */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-lg bg-red-50 text-red-700 text-xs font-semibold uppercase">
                  {p.etiqueta} · {p.codigo}
                </span>
                <h2 className="text-lg font-bold text-slate-900 mt-2">{nombre}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  {p.dias} días / {p.noches} noches · {p.notaTarifa}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <p className="text-xs text-slate-500">Precio por persona desde</p>
                <p className="text-3xl font-extrabold text-[#0a1628] tabular-nums mt-0.5">
                  {precio} <span className="text-sm font-semibold text-slate-500">USD</span>
                </p>
              </div>

              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-colors"
              >
                <WhatsAppIcon size={18} />
                Cotizar y separar por WhatsApp
              </a>

              <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-600">
                <p className="font-semibold text-slate-800">¿Por qué reservar con Cityland Travel?</p>
                <p>• Agencia formal en Lima (RUC {EMPRESA_RUC}).</p>
                <p>• Atención presencial en {EMPRESA_DIRECCION}.</p>
                <p>• Boleta o factura electrónica por cada pago.</p>
                <p>• Asesoría completa de vuelos, escalas y requisitos.</p>
              </div>
            </div>
          </aside>
        </section>

        {/* Paquetes relacionados */}
        {relacionados.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
            <h2 className="text-xl font-bold text-slate-900 mb-5">Otros paquetes que te pueden interesar</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relacionados.map((rel) => (
                <Link
                  key={rel.codigo}
                  href={rutaPaquete(rel.slug)}
                  className="group rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-slate-300 hover:shadow-md transition-[border-color,box-shadow]"
                >
                  <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={rel.imagenUrl || rel.flyerUrl}
                      alt={formatoTituloCorto(rel.titulo)}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold mb-1.5">
                      {rel.etiqueta}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors line-clamp-1">
                      {formatoTituloCorto(rel.titulo)}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {rel.dias} días · {rel.ciudades.slice(0, 3).join(", ")}
                    </p>
                    <p className="text-base font-extrabold text-[#0a1628] mt-2 tabular-nums">
                      Desde {formatoUSD(rel.precioUsd)} USD
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <WhatsAppFloat href={wa} titulo={`Desde ${precio} USD`} subtitulo={nombre} />
    </>
  );
}
