import SchemaOrg from "@/components/SchemaOrg";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProofBar from "@/components/ProofBar";
import Destinos from "@/components/Destinos";
import Migratorio from "@/components/Migratorio";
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
        {/* 1. Atención e Interés: Propuesta clara + Cotizador + Oferta estrella */}
        <Hero />

        {/* 2. Confianza instantánea */}
        <ProofBar />

        {/* 3. Deseo: Los paquetes más vendidos y enlaces a los 11 destinos estrella */}
        <Destinos />

        {/* 4. Comparador de planes Europa Solo Ida ($799 · $899 · $999) */}
        <Migratorio />

        {/* 5. Objeciones resueltas y Oficina física */}
        <FAQ />
        <Mapa />
      </main>

      <Footer />
      <WhatsAppFloat />
      <CookieBar />
    </>
  );
}
