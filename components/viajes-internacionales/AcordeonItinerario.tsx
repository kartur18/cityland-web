"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Film, ImageIcon } from "lucide-react";
import type { DiaItinerario } from "@/lib/megatravel/catalogo";

export function MediaPaquete({
  titulo,
  imagenUrl,
  flyerUrl,
  videoItinerarioUrl,
  reelUrl,
}: {
  titulo: string;
  imagenUrl: string;
  flyerUrl: string;
  videoItinerarioUrl: string | null;
  reelUrl: string | null;
}) {
  const videoPrincipal = videoItinerarioUrl || reelUrl;
  const [vista, setVista] = useState<"video" | "flyer">(videoPrincipal ? "video" : "flyer");

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/70">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          Vista previa del viaje
        </span>
        {videoPrincipal && (
          <div className="inline-flex rounded-xl bg-slate-200/70 p-0.5 text-xs font-medium">
            <button
              type="button"
              onClick={() => setVista("video")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                vista === "video" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Film className="w-3.5 h-3.5" aria-hidden />
              {videoItinerarioUrl ? "Video itinerario" : "Video del destino"}
            </button>
            <button
              type="button"
              onClick={() => setVista("flyer")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                vista === "flyer" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" aria-hidden />
              Flyer oficial
            </button>
          </div>
        )}
      </div>

      {vista === "video" && videoPrincipal ? (
        <div className="bg-slate-950 flex items-center justify-center">
          <video
            key={videoPrincipal}
            src={videoPrincipal}
            poster={imagenUrl || flyerUrl}
            controls
            playsInline
            preload="metadata"
            className="w-full max-h-[460px] object-contain"
          />
        </div>
      ) : (
        <div className="relative aspect-[16/10] w-full bg-slate-100">
          <Image
            src={flyerUrl || imagenUrl}
            alt={`Flyer promocional ${titulo}`}
            fill
            sizes="(max-width: 768px) 100vw, 640px"
            className="object-contain"
          />
        </div>
      )}
    </div>
  );
}

export function AcordeonItinerario({ dias }: { dias: DiaItinerario[] }) {
  const [abierto, setAbierto] = useState<number>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
      {dias.map((d, idx) => {
        const esAbierto = abierto === idx;
        return (
          <div key={`${d.dia}-${idx}`}>
            <button
              type="button"
              onClick={() => setAbierto(esAbierto ? -1 : idx)}
              aria-expanded={esAbierto}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-[#0a1628] text-white text-xs font-semibold shrink-0 tabular-nums">
                  Día {d.dia}
                </span>
                <span className="text-sm sm:text-[15px] font-semibold text-slate-900 truncate">
                  {d.titulo}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                  esAbierto ? "rotate-180" : ""
                }`}
                aria-hidden
              />
            </button>
            {esAbierto && (
              <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed bg-slate-50/50">
                {d.descripcion}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
