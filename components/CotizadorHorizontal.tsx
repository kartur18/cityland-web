"use client";

import { useId, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { NUMERO_WHATSAPP_OFICIAL } from "@/components/constantes";
import { armarMensajeCotizacion, proximosMesesLima, PASAJEROS_OPCIONES } from "@/lib/cotizador";

const DESTINOS_SUGERIDOS = [
  "Madrid",
  "Barcelona",
  "Roma",
  "Milán",
  "París",
  "Punta Cana",
  "Cancún",
  "Cartagena",
  "Río de Janeiro",
  "Bogotá",
  "Panamá",
  "Miami",
  "Orlando",
  "Cusco y Machu Picchu",
];

/**
 * Barra horizontal de cotización estilo buscador de aerolínea/OTA (4 columnas en desktop).
 * Envía los 3 datos clave por WhatsApp con el tracking Ref Web intacto.
 */
export default function CotizadorHorizontal({ origen = "Buscador Hero" }: { origen?: string }) {
  const ruta = usePathname() || "/";
  const id = useId();
  const [destino, setDestino] = useState("");
  const [mes, setMes] = useState("");
  const [pasajeros, setPasajeros] = useState("");
  const meses = useMemo(() => proximosMesesLima(new Date()), []);

  const texto = `${armarMensajeCotizacion({ destino, mes, pasajeros })}\n\n📍 Ref Web: citylandtravel.com${ruta} [${origen}]`;
  const href = `https://wa.me/${NUMERO_WHATSAPP_OFICIAL}?text=${encodeURIComponent(texto)}`;

  const alCotizar = () => {
    window.gtag?.("event", "cotizador_whatsapp", {
      destino: destino.trim() || "sin_destino",
      mes: mes || "sin_mes",
      pasajeros: pasajeros || "sin_dato",
      landing_page: ruta,
      origen,
    });
  };

  const campo =
    "w-full h-12 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white focus:bg-white px-3.5 text-sm sm:text-base font-medium text-[#0a1628] focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all";

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xl shadow-slate-950/20 p-3.5 sm:p-5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
        <div className="md:col-span-4 min-w-0">
          <label htmlFor={`${id}-destino`} className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5 px-1">
            Destino
          </label>
          <input
            id={`${id}-destino`}
            type="text"
            list={`${id}-sugeridos`}
            value={destino}
            onChange={(e) => setDestino(e.target.value.slice(0, 60))}
            placeholder="¿A dónde quieres viajar? (Ej. Madrid)"
            autoComplete="off"
            className={campo}
          />
          <datalist id={`${id}-sugeridos`}>
            {DESTINOS_SUGERIDOS.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </div>

        <div className="md:col-span-3 min-w-0">
          <label htmlFor={`${id}-mes`} className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5 px-1">
            Mes de viaje
          </label>
          <select id={`${id}-mes`} value={mes} onChange={(e) => setMes(e.target.value)} className={campo}>
            <option value="">Elige el mes</option>
            {meses.map((m) => (
              <option key={m} value={m}>
                {m.charAt(0).toUpperCase() + m.slice(1)}
              </option>
            ))}
            <option value="aun-no-se">Aún no tengo fecha</option>
          </select>
        </div>

        <div className="md:col-span-2 min-w-0">
          <label htmlFor={`${id}-pax`} className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5 px-1">
            Viajeros
          </label>
          <select id={`${id}-pax`} value={pasajeros} onChange={(e) => setPasajeros(e.target.value)} className={campo}>
            <option value="">Personas</option>
            {PASAJEROS_OPCIONES.map((p) => (
              <option key={p} value={p}>
                {p === "1" ? "1 persona" : `${p} personas`}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={alCotizar}
            className="btn-wa-pulse shimmer-effect w-full h-12 inline-flex items-center justify-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-5 rounded-xl text-sm font-extrabold shadow-md shadow-emerald-900/20 whitespace-nowrap"
          >
            <WhatsAppIcon size={18} />
            <span>Cotizar por WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
