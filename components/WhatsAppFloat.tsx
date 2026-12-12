"use client";

import { usePathname } from "next/navigation";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { NUMERO_WHATSAPP_OFICIAL } from "@/components/constantes";

// En las páginas de paquetes la barra del celular muestra el precio y abre el mensaje de ese paquete.
export default function WhatsAppFloat({ href, titulo, subtitulo }: { href?: string; titulo?: string; subtitulo?: string } = {}) {
  const pathname = usePathname() || "/";
  const mensaje = `¡Hola Cityland Travel! Vi su página web y deseo cotizar paquetes y vuelos con un asesor.\n\n📍 Ref Web: citylandtravel.com${pathname} [Botón Flotante]`;
  const hrefDinamico = href ?? `https://wa.me/${NUMERO_WHATSAPP_OFICIAL}?text=${encodeURIComponent(mensaje)}`;

  return (
    <>
      {/* Desktop floating button (compacto, sin tapar tarjetas) */}
      <aside aria-label="Contacto directo por WhatsApp" className="fixed bottom-5 right-5 z-[998] max-md:hidden">
        <a
          href={hrefDinamico}
          target="_blank"
          rel="noopener noreferrer"
          title="Cotizar por WhatsApp · Separa con un adelanto"
          className="bg-[#15803d] hover:bg-[#166534] text-white w-14 h-14 rounded-full shadow-lg shadow-emerald-600/30 flex items-center justify-center hover:-translate-y-1 hover:shadow-xl transition-all cursor-pointer"
          aria-label="Contactar por WhatsApp a Cityland Travel"
        >
          <WhatsAppIcon size={26} />
        </a>
      </aside>

      {/* Espaciador para que la barra móvil no tape el pie */}
      <div className="h-16 md:hidden" aria-hidden="true" />

      {/* Mobile bottom bar */}
      <aside
        aria-label="Barra de contacto móvil"
        className="hidden max-md:block fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-xl pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] px-4 shadow-[0_-2px_16px_rgba(0,0,0,.08)] border-t border-slate-100"
      >
        <div className="flex gap-2 items-center">
          <div className="flex-1 min-w-0">
            <strong className="text-[12px] text-[#0a1628] block font-bold truncate">{titulo ?? "Separa tu paquete con un adelanto"}</strong>
            <span className="text-[11px] text-slate-600 flex items-center gap-1">{subtitulo ?? "Escríbenos y te cotizamos por WhatsApp"}</span>
          </div>
          <a
            href={hrefDinamico}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-1.5 bg-[#15803d] hover:bg-[#166534] text-white px-5 py-3 min-h-[44px] rounded-xl text-[13px] font-bold shadow-md shadow-emerald-500/20 transition-colors"
          >
            <WhatsAppIcon size={16} />
            Cotizar
          </a>
        </div>
      </aside>
    </>
  );
}
