import SchemaOrg from "@/components/SchemaOrg";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoriasExploracion from "@/components/CategoriasExploracion";
import SeccionHomeInternacionales from "@/components/viajes-internacionales/SeccionHomeInternacionales";
import Destinos from "@/components/Destinos";
import Migratorio from "@/components/Migratorio";
import ComoReservar from "@/components/ComoReservar";
import FAQ from "@/components/FAQ";
import Mapa from "@/components/Mapa";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import CookieBar from "@/components/CookieBar";

export default function LandingPage() {
  return (
    <>
      <SchemaOrg />
      <Navbar />

      <main id="main-content">
        {/* 1. Banner Panorámico + Buscador Horizontal Único */}
        <Hero />

        {/* 2. Explora por Tipo de Viaje (4 Puertas Visuales) */}
        <CategoriasExploracion />

        {/* 3. Viajes Internacionales y Ofertas 2x1 */}
        <SeccionHomeInternacionales />

        {/* 4. Catálogo de Destinos Más Vendidos + Enlaces Directos */}
        <Destinos />

        {/* 5. Planes Especiales Europa Solo Ida ($799 · $899 · $999) */}
        <Migratorio />

        {/* 6. Cómo Reservar en 3 Pasos */}
        <ComoReservar />

        {/* 7. Preguntas Frecuentes y Oficina Física */}
        <FAQ />
        <Mapa />
      </main>

      <Footer sinCotizador />
      <WhatsAppFloat />
      <CookieBar />
    </>
  );
}
