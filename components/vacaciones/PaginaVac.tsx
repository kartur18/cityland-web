import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Portada from "@/components/vacaciones/Portada";
import { Hoteles } from "@/components/vacaciones/Precios";
import { Confianza, PreciosPorMes } from "@/components/lima-madrid/BloquesLM";
import { fotoRealHotel } from "@/lib/vacaciones/fotos-hotel";
import { mesesVac } from "@/lib/vacaciones/meses";
import { Cierre, Enlaces, Preguntas, Resumen } from "@/components/vacaciones/Detalles";
import { buildWaUrl, EMPRESA_NOMBRE } from "@/components/constantes";
import { formatoUSD } from "@/lib/formato-precio";
import { URL_BASE_SEO } from "@/lib/seo-arquitectura";
import { safeJsonLd } from "@/lib/seguridad-http";
import { ROBOTS_INDEXABLE } from "@/lib/indexacion";
import { textoNoches } from "@/lib/vacaciones/comun";
import { fotoPorIndice } from "@/lib/vacaciones/fotos";
import { precioHotel } from "@/lib/vacaciones/precios";
import { paginasLiberadas, rutaVac } from "@/lib/vacaciones/paginas";
import { descripcionDe, desdePagina, h1De, hotelesDe, introDe, nochesDe, nombreMes, nombreProducto, preguntasDe, temporadaDe, tituloDe } from "@/lib/vacaciones/textos";
import type { Hotel, PaginaVacaciones } from "@/lib/vacaciones/tipos";

export function metadataVac(p: PaginaVacaciones): Metadata {
  const url = `${URL_BASE_SEO}${rutaVac(p)}`;
  // En la página de un hotel, la vista previa usa la foto real del hotel.
  const foto = (p.hotel && fotoRealHotel(p.destino, p.hotel, 1600)) || fotoPorIndice(p.destino.fotos, indiceFoto(p));
  return {
    title: { absolute: tituloDe(p) },
    description: descripcionDe(p),
    alternates: { canonical: url },
    robots: ROBOTS_INDEXABLE,
    openGraph: { type: "website", url, title: tituloDe(p), description: descripcionDe(p), siteName: EMPRESA_NOMBRE, locale: "es_PE", images: [{ url: foto.src, alt: foto.alt }] },
    twitter: { card: "summary_large_image", title: tituloDe(p), description: descripcionDe(p), images: [foto.src] },
  };
}

// Páginas hermanas no repiten portada: la foto depende del largo de la variante.
const indiceFoto = (p: PaginaVacaciones) => (p.variante ? p.variante.length + (p.mes ?? 0) : 0);

function wa(mensaje: string, ruta: string): string {
  return buildWaUrl({ mensajePersonalizado: `Hola, Cityland Travel. ${mensaje} ¿Me ayudan con fechas y precios?`, refWeb: `citylandtravel.com${ruta}` });
}

export default function PaginaVac({ p }: { p: PaginaVacaciones }) {
  const d = p.destino;
  const ruta = rutaVac(p);
  const noches = nochesDe(p);
  const desde = desdePagina(p);
  const h1 = h1De(p);
  const consulta = { noches, mes: p.mes, temporada: temporadaDe(p), ciudad: p.ciudad };
  const waGeneral = wa(`Quiero cotizar: ${h1}, ${textoNoches(noches)}, desde ${formatoUSD(desde)} por persona.`, ruta);
  const hoteles = hotelesDe(p).slice(0, 3);
  // Solo las 3 dudas que frenan la compra: precio, qué incluye y cómo se separa.
  const preguntas = preguntasDe(p).filter((_, i) => i !== 2 && i !== 3);

  // Solo se enlaza lo ya publicado: las tandas futuras no existen todavía para Google.
  const hermanas = paginasLiberadas().filter((x) => x.destino === d && x !== p);
  const de = (clase: PaginaVacaciones["clase"]) => hermanas.filter((x) => x.clase === clase);
  const rutaHotel = (h: Hotel) => {
    const x = de("hotel").find((y) => y.hotel === h);
    return x && x !== p ? rutaVac(x) : undefined;
  };
  const hub = { nombre: nombreProducto(d), href: `/vacaciones/${d.slug}` };
  const migas: { nombre: string; href?: string }[] = [
    { nombre: "Inicio", href: "/" },
    { nombre: "Vacaciones", href: "/vacaciones" },
    ...(d.grupo === "todo-incluido" ? [{ nombre: "Todo incluido", href: "/vacaciones/todo-incluido" }] : []),
    ...(p.variante ? [hub, { nombre: h1 }] : [{ nombre: hub.nombre }]),
  ];

  const tituloHoteles = p.hotel ? "Tu hotel y dos opciones parecidas" : p.perfil ? `Hoteles recomendados ${p.perfil.sufijo}` : `Hoteles en ${d.nombre}`;
  const etiqueta = p.especial ? `${p.especial.nombre} · ${p.especial.fechas}` : `${d.pais} · ${d.gancho}`;
  const chips = [p.ciudad ? `Vuelo desde ${p.ciudad.nombre}` : "Vuelo desde Lima", hoteles.every((h) => h.todoIncluido) ? "Todo incluido" : "Hotel con desayuno", "Traslados", "Asistencia"];

  const foto = (p.hotel && fotoRealHotel(d, p.hotel, 1600)) || fotoPorIndice(d.fotos, indiceFoto(p));
  const precios = hoteles.map((h) => precioHotel(h, d, consulta));
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        name: h1,
        description: descripcionDe(p),
        url: `${URL_BASE_SEO}${ruta}`,
        image: foto.src,
        touristType: p.perfil?.nombre,
        provider: { "@type": "TravelAgency", name: EMPRESA_NOMBRE, url: URL_BASE_SEO },
        itinerary: { "@type": "Place", name: d.nombre, address: { "@type": "PostalAddress", addressCountry: d.pais } },
        offers: {
          "@type": "AggregateOffer",
          lowPrice: Math.min(desde, ...precios),
          highPrice: Math.max(desde, ...precios),
          offerCount: Math.max(precios.length, 1),
          priceCurrency: "USD",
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

  const enlace = (x: PaginaVacaciones, texto: string) => ({ href: rutaVac(x), texto });
  const grupos = [
    { titulo: `Hoteles en ${d.nombre}`, enlaces: de("hotel").map((x) => enlace(x, x.hotel!.nombre)) },
    { titulo: "Por mes de viaje", enlaces: de("mes").map((x) => enlace(x, nombreMes(x.mes!).replace(/^./, (c) => c.toUpperCase()))) },
    { titulo: "Por duración", enlaces: de("noches").map((x) => enlace(x, textoNoches(x.noches!))) },
    { titulo: "Por tipo de viaje", enlaces: de("perfil").map((x) => enlace(x, x.perfil!.nombre)) },
    { titulo: "Fechas especiales", enlaces: de("especial").map((x) => enlace(x, x.especial!.nombre)) },
    { titulo: "Saliendo de provincia", enlaces: de("ciudad").map((x) => enlace(x, `Desde ${x.ciudad!.nombre}`)) },
    // Desde una variante fina, sus cruces más cercanos (mismo mes, mismo perfil o mismo hotel).
    {
      titulo: "También te puede interesar",
      enlaces: hermanas
        .filter((x) => x.clase !== "hub" && x.variante?.includes("-") && ((p.mes && x.mes === p.mes) || (p.perfil && x.perfil === p.perfil) || (p.hotel && x.hotel === p.hotel)))
        .slice(0, 12)
        .map((x) => enlace(x, h1De(x).replace(`${nombreProducto(d)} `, "").replace(`, ${d.nombre}`, ""))),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <Navbar />
      <main className="bg-white text-[#0a1628]">
        <Portada
          migas={migas}
          etiqueta={etiqueta}
          h1={h1}
          intro={introDe(p)}
          desde={desde}
          detallePrecio={`Por persona en habitación doble · ${textoNoches(noches)}`}
          incluye={chips}
          foto={foto}
          wa={waGeneral}
        />
        <Confianza cuarto={{ t: "Vuelo y hotel juntos", d: "Un solo pago, sin armar nada por tu cuenta" }} />
        <Hoteles
          destino={d}
          hoteles={hoteles}
          consulta={consulta}
          titulo={tituloHoteles}
          rutaHotel={rutaHotel}
          waHotel={(h, precio) => wa(`Quiero cotizar ${h.nombre} en ${d.nombre}, ${textoNoches(noches)}, desde ${formatoUSD(precio)} por persona.`, ruta)}
        />
        <PreciosPorMes
          meses={mesesVac(p)}
          titulo={p.hotel ? `Precio de ${p.hotel.nombre} por mes` : `Precio del paquete a ${d.nombre} por mes`}
          nota={`Por persona en habitación doble, ${textoNoches(noches)} con vuelo desde ${p.ciudad?.nombre ?? "Lima"}. Toca un mes para ver su oferta. Precios revisados en diciembre de 2026.`}
        />
        <Resumen destino={d} />
        <Preguntas preguntas={preguntas} titulo={`Preguntas sobre paquetes a ${d.nombre}`} />
        <Cierre titulo={`Tu viaje a ${d.nombre}, sin complicaciones`} texto={`${textoNoches(noches)} desde ${formatoUSD(desde)} por persona. Te respondemos por WhatsApp con opciones y precio final.`} wa={waGeneral} />
        <Enlaces grupos={grupos} />
      </main>
      <Footer />
      <WhatsAppFloat href={waGeneral} titulo={`Desde ${formatoUSD(desde)} por persona`} subtitulo={h1} />
    </>
  );
}
