"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { WA_LINK, TELEFONO, TELEFONO_FORMATEADO } from "@/components/constantes";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import PhoneIcon from "@/components/icons/PhoneIcon";
import FlagIcon from "@/components/icons/FlagIcon";

const PRIMARY_LINKS: {
  label: string;
  href: string;
  highlight?: boolean;
  badgeColor?: "red" | "sky";
  flag?: string;
}[] = [
  { label: "España", href: "/espana", highlight: true, badgeColor: "red", flag: "España" },
  { label: "Lima–Madrid", href: "/lima-madrid", highlight: true, badgeColor: "red", flag: "España" },
  { label: "Italia", href: "/italia", highlight: true, badgeColor: "sky", flag: "Italia" },
  { label: "Francia", href: "/francia", highlight: true, badgeColor: "sky", flag: "Francia" },
  { label: "Vacaciones", href: "/vacaciones", highlight: true, badgeColor: "sky", flag: "República Dominicana" },
  { label: "2x1 Internacionales", href: "/viajes-internacionales", highlight: true, badgeColor: "red" },
  { label: "Migratorios", href: "/paquetes-migratorios" },
  { label: "Cusco", href: "/cusco" },
  { label: "Visas", href: "/visas" },
];

const TOP_BAR_LINKS: { label: string; href: string; flag?: string }[] = [
  { label: "Paquetes Migratorios (solo ida desde $799)", href: "/paquetes-migratorios", flag: "Europa" },
  { label: "🔍 Catálogo de ofertas", href: "/directorio#buscador" },
  { label: "✈️ Guía Europa 2026 (BOE)", href: "/guia-europa" },
  { label: "Seguros 30.000€", href: "/seguros" },
  { label: "Luna de Miel & 15 Años", href: "/luna-de-miel" },
  { label: "Promociones Escolares", href: "/colegios" },
  { label: "Viajes Corporativos", href: "/empresas" },
];

const ALL_MOBILE_LINKS: {
  label: string;
  href: string;
  highlight?: boolean;
  flag?: string;
}[] = [
  { label: "🔍 Buscador de ofertas y hoteles", href: "/directorio#buscador", highlight: true },
  ...PRIMARY_LINKS,
  ...TOP_BAR_LINKS.slice(2),
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    if (!abierto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [abierto]);

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* Franja Superior Corporativa Tipo Aerolínea (100% visible sin cortar textos ni teléfono) */}
        <div className="bg-[#0a1628] text-slate-300 text-[11px] py-1.5 border-b border-slate-800/80 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-medium">
              <span className="inline-flex items-center gap-1.5 text-white font-semibold whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                Cityland Group E.I.R.L. · RUC 20614914239
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-200 whitespace-nowrap">
                📍 Av. Antúnez de Mayolo 814, Los Olivos, Lima
              </span>
            </div>

            <div className="flex items-center gap-3.5 shrink-0">
              <Link
                href="/directorio#buscador"
                className="hover:text-white font-semibold transition-colors whitespace-nowrap"
              >
                Catálogo de ofertas
              </Link>
              <span className="text-slate-600">|</span>
              <a
                href={`tel:${TELEFONO}`}
                className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-bold whitespace-nowrap"
              >
                <PhoneIcon className="w-3 h-3 fill-current shrink-0" />
                <span>{TELEFONO_FORMATEADO}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Barra Principal Luminosa y Simétrica (Sin desborde horizontal) */}
        <nav
          aria-label="Navegación principal"
          className={`bg-white/95 backdrop-blur-md transition-all duration-300 ${
            scrolled
              ? "border-b border-slate-200/90 shadow-sm py-2"
              : "border-b border-slate-200/70 py-2.5"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
            {/* Logo Oficial */}
            <Link
              href="/"
              aria-label="Cityland Travel - Inicio"
              className="flex items-center shrink-0"
            >
              <div className="relative h-11 sm:h-13 w-36 sm:w-44 flex items-center">
                <Image
                  src="/logo-transparent.png"
                  alt="Cityland Travel - Agencia de Viajes en Lima"
                  fill
                  priority
                  sizes="(max-width: 640px) 144px, 176px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            {/* Enlaces Principales Desktop */}
            <div className="hidden lg:flex items-center gap-1">
              {PRIMARY_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[13px] font-semibold text-slate-700 hover:text-[#0a1628] hover:bg-slate-100 transition-colors px-3 py-1.5 rounded-full whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Botones Derecha Desktop (Buscador + WhatsApp) */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <Link
                href="/directorio#buscador"
                title="Buscar paquetes, hoteles y destinos"
                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-[#0a1628] px-3.5 py-2.5 rounded-full text-xs font-extrabold transition-colors whitespace-nowrap"
              >
                <span>🔍</span>
                {/* A 1280 px las palabras empujaban fuera el botón de WhatsApp: el ícono basta hasta 2xl. */}
                <span className="hidden 2xl:inline">Buscar</span>
              </Link>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-pulse inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-4 xl:px-5 py-2.5 rounded-full text-xs font-bold shadow-md cursor-pointer whitespace-nowrap"
              >
                <WhatsAppIcon size={15} />
                <span className="2xl:hidden">Cotizar</span>
                <span className="hidden 2xl:inline">Cotizar por WhatsApp</span>
              </a>
            </div>

            {/* Controles Móvil */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <Link
                href="/directorio#buscador"
                aria-label="Buscar destino u hotel"
                className="inline-flex items-center justify-center bg-slate-100 text-[#0a1628] w-11 h-11 rounded-full text-sm font-extrabold border border-slate-200/80"
              >
                🔍
              </Link>
              {/* Bajo 640 px no entra junto al logo, «Cotizar» y el menú: el menú quedaba fuera de la pantalla (360-390 px). España sigue en el menú. */}
              <Link
                href="/espana"
                className="hidden sm:inline-flex items-center gap-1 bg-red-50 text-red-700 px-3 min-h-[44px] rounded-full text-xs font-extrabold border border-red-200/60"
              >
                <FlagIcon pais="España" className="w-3 h-2" />
                <span>España</span>
              </Link>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-pulse inline-flex items-center gap-1.5 bg-[#15803d] text-white px-3.5 min-h-[44px] rounded-full text-xs font-bold cursor-pointer"
                aria-label="Cotizar por WhatsApp"
              >
                <WhatsAppIcon size={14} />
                <span>Cotizar</span>
              </a>

              <button
                onClick={() => setAbierto(!abierto)}
                className="flex flex-col items-center justify-center gap-[5px] min-w-[44px] min-h-[44px] rounded-xl hover:bg-slate-100 transition cursor-pointer"
                aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={abierto}
              >
                <span
                  className={`block w-5 h-[2px] bg-[#0a1628] rounded-full transition-all duration-300 ${
                    abierto ? "rotate-45 translate-y-[7px]" : ""
                  }`}
                />
                <span
                  className={`block w-5 h-[2px] bg-[#0a1628] rounded-full transition-all duration-300 ${
                    abierto ? "opacity-0 scale-x-0" : ""
                  }`}
                />
                <span
                  className={`block w-5 h-[2px] bg-[#0a1628] rounded-full transition-all duration-300 ${
                    abierto ? "-rotate-45 -translate-y-[7px]" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Menú Desplegable Móvil con las 11 Secciones */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={`fixed inset-0 bg-white z-[60] flex flex-col transition-all duration-300 lg:hidden ${
          abierto ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 border-b border-slate-200/80 shrink-0">
          <Link
            href="/"
            onClick={() => setAbierto(false)}
            aria-label="Cityland Travel - Inicio"
            className="flex items-center shrink-0"
          >
            <div className="relative h-11 w-36 flex items-center">
              <Image
                src="/logo-transparent.png"
                alt="Cityland Travel"
                fill
                sizes="144px"
                className="object-contain object-left"
              />
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setAbierto(false)}
            aria-label="Cerrar menú"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl text-[#0a1628] hover:bg-slate-100 transition cursor-pointer text-xl font-bold"
          >
            ✕
          </button>
        </div>
        <div className="flex flex-col px-6 pt-3 gap-0.5 flex-1 overflow-y-auto">
          {ALL_MOBILE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setAbierto(false)}
              className={`text-sm font-bold py-3 border-b border-slate-100 flex items-center justify-between ${
                link.highlight ? "text-red-600" : "text-[#0a1628]"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {link.flag && (
                  <FlagIcon pais={link.flag} className="w-4 h-3 shrink-0" />
                )}
                <span>{link.label}</span>
              </span>
              <span className="text-xs text-slate-400">→</span>
            </Link>
          ))}

          <div className="mt-5 flex flex-col gap-3 pb-8">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setAbierto(false)}
              className="inline-flex items-center justify-center gap-2 bg-[#15803d] text-white px-6 py-3.5 rounded-full text-sm font-bold shadow-md"
            >
              <WhatsAppIcon size={18} />
              <span>Cotizar por WhatsApp</span>
            </a>
            <p className="text-center text-[11px] text-slate-600">
              Cityland Group E.I.R.L. · RUC 20614914239 · Los Olivos, Lima
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
