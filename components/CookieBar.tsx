"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function CookieBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && localStorage.getItem("cookiesAccepted")) return;
    } catch {
      // Navegadores con storage bloqueado o modo privado estricto
    }
    const t = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(t);
  }, []);

  const aceptar = () => {
    setVisible(false);
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem("cookiesAccepted", "1");
      }
    } catch {
      // Storage bloqueado
    }
  };

  if (!visible) return null;

  return (
    // En celular sube sobre la barra fija de WhatsApp (≈72 px) para no taparla.
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed bottom-[88px] left-3 right-3 z-[9990] animate-fade-up md:bottom-4 md:left-4 md:right-auto md:max-w-xs"
    >
      <div className="bg-slate-900/95 backdrop-blur-md text-slate-300 p-3.5 rounded-2xl shadow-2xl border border-slate-700/80 text-[11px] flex items-center justify-between gap-3">
        <span>
          Usamos cookies para mejorar tu experiencia.{" "}
          <Link href="/politicas" className="underline text-white hover:text-amber-300">
            Ver políticas
          </Link>
        </span>
        <button
          type="button"
          onClick={aceptar}
          className="bg-white hover:bg-slate-100 text-slate-900 px-3 py-1.5 rounded-xl font-bold text-[11px] transition shrink-0 cursor-pointer shadow-xs"
        >
          Entendido
        </button>
      </div>
    </div>
  );
}
