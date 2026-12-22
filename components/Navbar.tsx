"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, MapPin, Search } from "lucide-react";
import { WA_LINK, TELEFONO, TELEFONO_FORMATEADO } from "@/lib/contacto";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import PhoneIcon from "@/components/icons/PhoneIcon";
import FlagIcon from "@/components/icons/FlagIcon";

const DESKTOP_MAIN_LINKS: {
  label: string;
  href: string;
  flag?: string;
}[] = [
  { label: "España", href: "/espana", flag: "España" },
  { label: "Lima–Madrid", href: "/lima-madrid", flag: "España" },
  { label: "Italia", href: "/italia", flag: "Italia" },
  { label: "Vacaciones", href: "/vacaciones", flag: "República Dominicana" },
  { label: "2x1 Internacionales", href: "/viajes-internacionales" },
  { label: "Migratorios", href: "/paquetes-migratorios" },
];

const DESKTOP_MORE_LINKS: {
  label: string;
  desc: string;
  href: string;
  flag?: string;
}[] = [
  { label: "Francia", desc: "París, Lyon, Marsella y Costa Azul", href: "/francia", flag: "Francia" },
  { label: "Cusco y Machu Picchu", desc: "Vuelos, tren turístico y entradas", href: "/cusco", flag: "Perú" },
  { label: "Seguros de Viaje 30.000€", desc: "Asistencia médica Schengen y mundial", href: "/seguros" },
  { label: "Guía Europa (BOE)", desc: "Requisitos y bolsa de viaje desde Perú", href: "/guia-europa" },
  { label: "Visas y Trámites", desc: "Asesoría migratoria y entrevistas", href: "/visas" },
  { label: "Luna de Miel & 15 Años", desc: "Viajes a medida para fechas especiales", href: "/luna-de-miel" },
  { label: "Promociones Escolares", desc: "Viajes de promoción seguros y formales", href: "/colegios" },
  { label: "Viajes Corporativos", desc: "Atención para empresas con factura RUC 20", href: "/empresas" },
];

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
  { label: "Catálogo de ofertas", href: "/directorio#buscador" },
  { label: "Guía Europa (BOE)", href: "/guia-europa" },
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
  { label: "Buscador de ofertas y hoteles", href: "/directorio#buscador", highlight: true },
  ...PRIMARY_LINKS,
  ...TOP_BAR_LINKS.slice(2),
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [masAbierto, setMasAbierto] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const masRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (!masAbierto) return;
    const onClickFuera = (e: MouseEvent) => {
      if (masRef.current && !masRef.current.contains(e.target as Node)) setMasAbierto(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMasAbierto(false);
    };
    document.addEventListener("mousedown", onClickFuera);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickFuera);
      window.removeEventListener("keydown", onKey);
    };
  }, [masAbierto]);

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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#0a1628] focus:text-white focus:px-4 focus:py-2 focus:rounded-xl focus:text-xs focus:font-bold focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>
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
              <span className="inline-flex items-center gap-1 text-slate-200 whitespace-nowrap">
                <MapPin className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                Av. Antúnez de Mayolo 814, Los Olivos, Lima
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

            {/* Enlaces Principales Desktop (6 rutas core + desplegable Servicios estilo aerolínea) */}
            <div className="hidden lg:flex items-center gap-1">
              {DESKTOP_MAIN_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[13px] font-semibold text-slate-700 hover:text-[#0a1628] hover:bg-slate-100 transition-colors px-3 py-1.5 rounded-full whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
              <div ref={masRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMasAbierto((v) => !v)}
                  aria-expanded={masAbierto}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-slate-700 hover:text-[#0a1628] hover:bg-slate-100 transition-colors px-3 py-1.5 rounded-full whitespace-nowrap cursor-pointer"
                >
                  <span>Servicios</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${masAbierto ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {masAbierto && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-[420px] rounded-2xl bg-white border border-slate-200/90 shadow-xl p-2 grid grid-cols-2 gap-1 z-50 animate-fade-up"
                  >
                    {DESKTOP_MORE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setMasAbierto(false)}
                        className="rounded-xl p-2.5 hover:bg-slate-50 transition-colors block"
                      >
                        <span className="flex items-center gap-1.5 text-xs font-bold text-[#0a1628]">
                          {item.flag && <FlagIcon pais={item.flag} className="w-3.5 h-2.5 shrink-0" />}
                          <span>{item.label}</span>
                        </span>
                        <span className="block text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {item.desc}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Botones Derecha Desktop (Buscador + WhatsApp) */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <Link
                href="/directorio#buscador"
                title="Buscar paquetes, hoteles y destinos"
                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-[#0a1628] px-3.5 py-2 rounded-full text-xs font-bold transition-colors whitespace-nowrap"
              >
                <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden xl:inline">Buscar</span>
              </Link>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-pulse inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-4 xl:px-5 py-2 rounded-full text-xs font-bold shadow-md cursor-pointer whitespace-nowrap"
              >
                <WhatsAppIcon size={15} />
                <span className="xl:hidden">Cotizar</span>
                <span className="hidden xl:inline">Cotizar por WhatsApp</span>
              </a>
            </div>

            {/* Controles Móvil */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <Link
                href="/directorio#buscador"
                aria-label="Buscar destino u hotel"
                className="inline-flex items-center justify-center bg-slate-100 text-[#0a1628] w-11 h-11 rounded-full border border-slate-200/80"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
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
        aria-hidden={!abierto}
        inert={!abierto}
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
