import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PortadaLM from "@/components/lima-madrid/PortadaLM";
import CotizaRapido from "@/components/lima-madrid/CotizaRapido";
import { Confianza, FranjaLM, OtrasOfertas, PreciosPorMes, Vitrina } from "@/components/lima-madrid/BloquesLM";
import { Cierre, Enlaces, Preguntas } from "@/components/vacaciones/Detalles";
import { buildWaUrl, EMPRESA_NOMBRE } from "@/components/constantes";
import { formatoUSD } from "@/lib/formato-precio";
import { URL_BASE_SEO } from "@/lib/seo-arquitectura";
import { safeJsonLd } from "@/lib/seguridad-http";
import { ROBOTS_INDEXABLE } from "@/lib/indexacion";
import { gruposDe, mesesDe, ofertasDe, vitrinaDe } from "@/lib/lima-madrid/enlaces";
import { fotoLM } from "@/lib/lima-madrid/fotos";
import { mesDe, PRECIOS_REVISADOS, VIGENCIA_PRECIOS } from "@/lib/lima-madrid/precios";
import { RAIZ_LM, rutaLM } from "@/lib/lima-madrid/paginas";
import { chipsLM, descripcionLM, desdeLM, estiloLM, etiquetaLM, frasesLM, h1LM, origenDe, preguntasLM, tituloLM, urgenciaLM } from "@/lib/lima-madrid/textos";
import type { PaginaLM } from "@/lib/lima-madrid/tipos";

export function metadataLM(p: PaginaLM): Metadata {
  const url = `${URL_BASE_SEO}${rutaLM(p)}`;
  return {
    title: { absolute: tituloLM(p) },
    description: descripcionLM(p),
    alternates: { canonical: url },
    robots: ROBOTS_INDEXABLE,
    openGraph: { type: "website", url, title: h1LM(p), description: descripcionLM(p), siteName: EMPRESA_NOMBRE, locale: "es_PE", images: [{ url: fotoLM(p).src, width: 1600, height: 1067, alt: fotoLM(p).alt }] },
    twitter: { card: "summary_large_image", title: tituloLM(p), description: descripcionLM(p), images: [fotoLM(p).src] },
  };
}

function incluyeDe(p: PaginaLM): string[] {
  const lista = ["Boleto ida y vuelta en clase económica", p.promo?.slug === "con-maleta" ? "Equipaje de mano y maleta de 23 kg" : "Equipaje de mano"];
  if (p.promo?.slug === "con-seguro-de-viaje") lista.push("Seguro de viaje para Europa");
  if (p.ciudad) lista.push(`Tramo ${p.ciudad.nombre}–Lima en el mismo boleto`);
  lista.push("Comparamos 7 aerolíneas por ti");
  return lista;
}

export default function PaginaLMVista({ p }: { p: PaginaLM }) {
  const ruta = rutaLM(p);
  const h1 = h1LM(p);
  const desde = desdeLM(p);
  const mes = mesDe(p);
  const producto = `${h1.replace("Pasajes ", "pasajes ")}, desde ${formatoUSD(desde)} por persona`;
  const wa = buildWaUrl({ mensajePersonalizado: `Hola, Cityland Travel. Quiero cotizar ${producto}. ¿Me ayudan con fechas y precios?`, refWeb: `citylandtravel.com${ruta}` });
  const frases = frasesLM(p);
  const migas: { nombre: string; href?: string }[] = [
    { nombre: "Inicio", href: "/" },
    { nombre: "España", href: "/espana" },
    ...(p.variante ? [{ nombre: "Lima–Madrid", href: RAIZ_LM }, { nombre: h1.replace("Pasajes ", "") }] : [{ nombre: "Lima–Madrid" }]),
  ];
  const preguntas = preguntasLM(p);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: h1,
        description: descripcionLM(p),
        image: fotoLM(p).src,
        brand: { "@type": "Brand", name: EMPRESA_NOMBRE },
        offers: {
          "@type": "Offer",
          price: desde,
          priceCurrency: "USD",
          priceValidUntil: VIGENCIA_PRECIOS,
          availability: "https://schema.org/InStock",
          url: `${URL_BASE_SEO}${ruta}`,
          seller: { "@type": "TravelAgency", name: EMPRESA_NOMBRE },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: migas.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.nombre, ...(m.href ? { item: `${URL_BASE_SEO}${m.href === "/" ? "" : m.href}` } : {}) })),
      },
      { "@type": "FAQPage", mainEntity: preguntas.map((q) => ({ "@type": "Question", name: q.q, acceptedAnswer: { "@type": "Answer", text: q.a } })) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <Navbar />
      <main className="bg-white text-[#0a1628]">
        <PortadaLM
          estilo={estiloLM(p)}
          migas={migas}
          sello={etiquetaLM(p)}
          h1={h1}
          intro={frases.slice(0, 2).join(" ")}
          desde={desde}
          chips={chipsLM(p)}
          urgencia={urgenciaLM(p)}
          foto={fotoLM(p)}
          wa={wa}
          origen={origenDe(p)}
          aerolinea={p.aerolinea?.nombre}
          tarifa={p.promo?.nombre ?? "Económica"}
          mes={p.especial?.nombre ?? mes?.nombre}
          temporada={mes ? `Temporada ${mes.temporada}` : undefined}
        />
        <Confianza />
        <CotizaRapido producto={producto} mesInicial={mes?.nombre} ruta={ruta} />
        {!p.variante && <Vitrina grupos={vitrinaDe()} />}
        <PreciosPorMes meses={mesesDe(p)} nota={`Ida y vuelta por persona, comprando con anticipación. Toca un mes para ver su oferta. Precios revisados en ${PRECIOS_REVISADOS}.`} titulo={`Precio del pasaje ${origenDe(p)}–Madrid ida y vuelta por mes`} />
        <FranjaLM incluye={incluyeDe(p)} />
        {p.variante && <OtrasOfertas ofertas={ofertasDe(p)} />}
        <Preguntas preguntas={preguntas} titulo={`Preguntas sobre pasajes ${origenDe(p)} Madrid ida y vuelta`} />
        <Cierre titulo="Tu pasaje a Madrid, sin complicaciones" texto={`${h1.replace("Pasajes ", "")} desde ${formatoUSD(desde)} por persona. Te respondemos por WhatsApp con opciones y precio final.`} wa={wa} />
        <Enlaces grupos={gruposDe(p)} />
      </main>
      <Footer sinCotizador />
      <WhatsAppFloat href={wa} titulo={`Desde ${formatoUSD(desde)} ida y vuelta`} subtitulo={h1} />
    </>
  );
}
