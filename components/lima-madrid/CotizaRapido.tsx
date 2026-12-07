"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { BotonWhatsApp, CONTENEDOR_VAC } from "@/components/vacaciones/Portada";
import { buildWaUrl } from "@/components/constantes";

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

function Contador({ etiqueta, valor, min, cambiar }: { etiqueta: string; valor: number; min: number; cambiar: (n: number) => void }) {
  const boton = "flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0a1628] ring-1 ring-slate-200 disabled:opacity-40";
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{etiqueta}</p>
      <div className="mt-1 flex items-center gap-3">
        <button type="button" className={boton} onClick={() => cambiar(valor - 1)} disabled={valor <= min} aria-label={`Quitar ${etiqueta.toLowerCase()}`}>
          <Minus aria-hidden="true" className="h-4 w-4" />
        </button>
        <span className="w-6 text-center text-lg font-extrabold text-[#0a1628]" aria-live="polite">{valor}</span>
        <button type="button" className={boton} onClick={() => cambiar(valor + 1)} disabled={valor >= 9} aria-label={`Agregar ${etiqueta.toLowerCase()}`}>
          <Plus aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// Arma el WhatsApp con mes y pasajeros: la asesora recibe el pedido completo y responde más rápido.
export default function CotizaRapido({ producto, mesInicial, ruta }: { producto: string; mesInicial?: string; ruta: string }) {
  const [mes, setMes] = useState(mesInicial ?? "");
  const [adultos, setAdultos] = useState(1);
  const [menores, setMenores] = useState(0);
  const lineas = [
    `Hola, Cityland Travel. Quiero cotizar: ${producto}.`,
    mes ? `Mes de viaje: ${mes}.` : "",
    `Pasajeros: ${adultos} adulto${adultos > 1 ? "s" : ""}${menores ? ` y ${menores} menor${menores > 1 ? "es" : ""}` : ""}.`,
    "¿Me ayudan con fechas y precios?",
  ].filter(Boolean);
  const wa = buildWaUrl({ mensajePersonalizado: lineas.join("\n"), refWeb: `citylandtravel.com${ruta} [Cotiza rápido]` });

  return (
    <section className="bg-[#f4f7fb] py-8">
      <div className={CONTENEDOR_VAC}>
        <div className="grid items-end gap-5 rounded-3xl bg-white p-5 shadow-sm md:grid-cols-[1.2fr_auto_auto_auto] md:p-6">
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-wide text-slate-500">¿En qué mes viajas?</span>
          <select
            value={mes}
            onChange={(e) => setMes(e.target.value)}
            className="mt-1 h-11 w-full rounded-xl bg-white px-3 text-[15px] font-semibold text-[#0a1628] ring-1 ring-slate-200"
          >
            <option value="">Aún no sé</option>
            {MESES.map((m) => (
              <option key={m} value={m}>
                {m.charAt(0).toUpperCase() + m.slice(1)}
              </option>
            ))}
          </select>
        </label>
        <Contador etiqueta="Adultos" valor={adultos} min={1} cambiar={setAdultos} />
        <Contador etiqueta="Menores" valor={menores} min={0} cambiar={setMenores} />
        <BotonWhatsApp href={wa} texto="Cotizar en 1 minuto" />
        </div>
      </div>
    </section>
  );
}
