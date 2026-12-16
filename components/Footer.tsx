import Image from "next/image";
import Link from "next/link";
import { WA_LINK, TELEFONO, TELEFONO_FORMATEADO, OFICINAS } from "@/components/constantes";
import CotizadorWhatsApp from "@/components/CotizadorWhatsApp";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import PhoneIcon from "@/components/icons/PhoneIcon";
import FlagIcon from "@/components/icons/FlagIcon";

function LibroIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0 fill-none stroke-current stroke-2" aria-hidden="true">
      <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z" />
      <path d="M4 19a2 2 0 0 1 2-2h13" />
    </svg>
  );
}

// Lima–Madrid ya trae su propio cotizador: lo apaga para no mostrar dos formularios.
export default function Footer({ sinCotizador = false }: { sinCotizador?: boolean } = {}) {
  return (
    <footer className="bg-[#0a1628] text-white/70 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 sm:pt-14 sm:pb-12">
        {/* Último empujón antes del pie: el cotizador aparece en todas las páginas, salvo las que traen el suyo */}
        {!sinCotizador && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-12 pb-12 border-b border-slate-800">
            <div className="lg:col-span-5">
              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight text-balance">
                ¿A dónde quieres viajar?
              </p>
              <p className="text-sm text-slate-300 mt-2">
                Cuéntanos destino, mes y cuántos viajan. Te respondemos por WhatsApp con precio y fechas.
              </p>
            </div>
            <div className="lg:col-span-7">
              <CotizadorWhatsApp titulo="Cotiza en 30 segundos" origen="Cotizador pie" />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-8 sm:mb-12">
          
          {/* Brand & Legal Info */}
          <div className="lg:col-span-4">
            <div className="relative h-16 sm:h-20 w-48 sm:w-60 mb-5">
              <Image
                src="/logo-transparent.png"
                alt="Cityland Travel - Agencia de Viajes"
                fill
                sizes="(max-width: 640px) 192px, 240px"
                className="object-contain object-left brightness-0 invert"
              />
            </div>
            
            <p className="text-xs text-slate-300 leading-relaxed mb-5 max-w-sm">
              Agencia de viajes formal con dos oficinas en Los Olivos. Cotizamos y emitimos vuelos, paquetes y seguros con comprobante electrónico.
            </p>

            <div className="space-y-3 text-xs text-slate-400 mb-6">
              {OFICINAS.map((o) => (
                <p key={o.ruc}>
                  <strong className="text-white block">{o.direccion}</strong>
                  {o.razonSocial} · RUC {o.ruc}
                </p>
              ))}
              <Link href="/canales-oficiales" className="inline-block text-emerald-300 hover:text-emerald-200 font-semibold">
                Verifica nuestros canales oficiales
              </Link>
            </div>

            {/* Redes Sociales Oficiales (SEO Entity Graph rel="me") */}
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                Síguenos en redes
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://www.facebook.com/citylandtraveloficial"
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label="Facebook Oficial de Cityland Travel (+22 mil seguidores)"
                  className="inline-flex items-center gap-2 bg-[#1877F2]/15 hover:bg-[#1877F2]/30 border border-[#1877F2]/40 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#3b82f6]" aria-hidden="true">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                  </svg>
                  <span>Facebook · 22K</span>
                </a>
                <a
                  href="https://www.instagram.com/citylandtravel/"
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label="Instagram Oficial de Cityland Travel (@citylandtravel)"
                  className="inline-flex items-center gap-2 bg-pink-500/15 hover:bg-pink-500/30 border border-pink-500/40 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-pink-400" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                  </svg>
                  <span>Instagram · @citylandtravel</span>
                </a>
              </div>
            </div>
          </div>

          {/* Destinos Internacionales */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold text-white mb-4 tracking-wider uppercase">
              Destinos Internacionales
            </h3>
            <div className="space-y-1 text-xs">
              <Link href="/viajes-internacionales/2x1" className="flex min-h-9 items-center text-emerald-300 hover:text-emerald-200 font-bold transition-colors">
                Ofertas 2x1 Internacionales
              </Link>
              <Link href="/viajes-internacionales" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Viajes Internacionales (183 programas)</Link>
              <Link href="/viajes-internacionales/turquia-y-dubai" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Turquía y Dubái</Link>
              <Link href="/viajes-internacionales/europa" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Circuitos por Europa</Link>
              <Link href="/paquetes-migratorios" className="flex min-h-9 items-center gap-1.5 text-amber-300 hover:text-amber-200 font-bold transition-colors">
                <FlagIcon pais="Europa" className="w-3.5 h-2.5 shrink-0" />
                <span>Paquetes migratorios (solo ida desde $799)</span>
              </Link>
              <Link href="/espana" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">España</Link>
              <Link href="/italia" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Italia</Link>
              <Link href="/europa-turquia" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Europa y Turquía</Link>
              <Link href="/caribe" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Caribe</Link>
              <Link href="/vacaciones" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Vacaciones todo incluido</Link>
              <Link href="/paquetes" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Todos los paquetes</Link>
              <Link href="/directorio#buscador" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Buscador de destinos</Link></div>
          </div>

          {/* Perú, Visas & Servicios */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold text-white mb-4 tracking-wider uppercase">
              Perú & Servicios
            </h3>
            <div className="space-y-1 text-xs">
              <Link href="/ofertas" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Ofertas con un adelanto</Link>
              <Link href="/cusco" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Cusco y Machu Picchu</Link>
              <Link href="/visas" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Asesoría de visas</Link>
              <Link href="/seguros" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Seguro de viaje</Link>
              <Link href="/hoteles" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Hoteles</Link>
              <Link href="/tours" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Tours</Link>
              <Link href="/traslados" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Traslados aeropuerto–hotel</Link>
              <Link href="/blog" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Guías de viaje</Link>
              <Link href="/politicas" className="flex min-h-9 items-center text-slate-300 hover:text-white transition-colors">Términos y políticas</Link>
              <Link href="/libro-de-reclamaciones" className="flex min-h-9 items-center gap-1.5 text-slate-300 hover:text-white transition-colors">
                <LibroIcon />
                <span>Libro de Reclamaciones</span>
              </Link></div>
          </div>

          {/* Contáctanos */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold text-white mb-4 tracking-wider uppercase">
              Sede Central & Contacto
            </h3>
            <div className="space-y-3 mb-6 text-xs text-slate-300">
              {OFICINAS.map((o) => (
                <div key={o.ruc} className="flex items-start gap-2.5">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-red-500 shrink-0 mt-0.5 fill-current" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span>{o.direccion}</span>
                </div>
              ))}
              
              <a href={`tel:${TELEFONO}`} className="flex items-center gap-2.5 hover:text-white transition-colors">
                <PhoneIcon className="w-4 h-4 fill-current text-slate-400 shrink-0" />
                <span>{TELEFONO_FORMATEADO}</span>
              </a>

              <div className="flex items-center gap-2.5 text-slate-400">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2 shrink-0">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <span>Lunes a Sábado: 9:00 AM – 7:00 PM</span>
              </div>
            </div>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-5 py-3 rounded-xl text-xs font-bold shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
            >
              <WhatsAppIcon size={16} />
              <span>Escribir al WhatsApp Oficial</span>
            </a>
          </div>

        </div>

        {/* Legal Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 space-y-3">
          <p className="text-[11px] text-slate-400 leading-relaxed text-center sm:text-left">
            * Tarifas referenciales expresadas en dólares estadounidenses (US$). Precio referencial por persona; varía según fecha y disponibilidad. Impuestos y tasas según fecha y aerolínea. Sujetas a disponibilidad aérea/hotelera y condiciones aplicables según fecha exacta de salida (Temporada 2026).
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-3 text-center sm:text-left">
            <span>&copy; 2026 Cityland Travel · Cityland Group E.I.R.L. (RUC 20614914239) y Cityland Travel S.A.C. (RUC 20611406305)</span>
            <Link href="/libro-de-reclamaciones" className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 font-semibold text-slate-200 hover:text-white underline-offset-2 hover:underline transition-colors">
              <LibroIcon />
              <span>Libro de Reclamaciones</span>
            </Link>
            <span>Lima, Perú · Agencia de Viajes y Turismo</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
