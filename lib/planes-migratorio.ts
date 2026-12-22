// Módulo liviano (~2.5 KB) con los 4 planes oficiales del paquete migratorio.
// Separado de lib/catalogo-paquetes-migratorios-1000.ts (122 KB) para evitar
// arrastrar las 1,000 landings al bundle cliente del buscador.

import { formatoUSD as usd } from "@/lib/formato-precio";
import { TARIFAS_MIGRATORIO_BASE, inicialSeparacion } from "@/lib/precios-migratorio";

export type SiloMigratorioId =
  | "espana"
  | "italia"
  | "francia-europa"
  | "salidas-peru"
  | "guias-dudas";

export interface PlanMigratorioOficialResumen {
  id: string;
  nombre: string;
  etiqueta: string;
  temporada: string;
  precioUSD: number;
  separaConUSD: number;
  destacado?: boolean;
  incluye: string[];
  mensajeWhatsAppBase: string;
}

// Escala general (España y resto de Europa). Italia y Francia tienen la suya en lib/precios-migratorio.ts.
export const PLANES_MIGRATORIOS_OFICIALES: PlanMigratorioOficialResumen[] = [
  {
    id: "promo-699",
    nombre: "Plan Promo",
    etiqueta: "Ahorro Anticipado",
    temporada: "Fines de Febrero, Marzo, Abril y Mayo",
    precioUSD: TARIFAS_MIGRATORIO_BASE.promo,
    separaConUSD: inicialSeparacion(TARIFAS_MIGRATORIO_BASE.promo),
    incluye: [
      "Pasaje de avión de ida emitido a tu nombre",
      "Reserva del vuelo de regreso",
      "Reserva de hotel confirmada por los días declarados",
      "Seguro médico de viaje (30.000€)",
      "Check-in 24h antes + Guía paso a paso de Migraciones",
    ],
    mensajeWhatsAppBase: `¡Hola! Quiero más información del paquete desde ${usd(TARIFAS_MIGRATORIO_BASE.promo)}`,
  },
  {
    id: "smart-799",
    nombre: "Plan Smart",
    etiqueta: "★ El Más Pedido",
    temporada: "Junio, Septiembre, Octubre y Noviembre",
    precioUSD: TARIFAS_MIGRATORIO_BASE.smart,
    separaConUSD: inicialSeparacion(TARIFAS_MIGRATORIO_BASE.smart),
    destacado: true,
    incluye: [
      "Pasaje de avión de ida con equipaje de cabina 10 kg",
      "Reserva de regreso activa 24h antes",
      "Reserva de hotel verificable o cuadre con Carta de Invitación",
      "Seguro médico Schengen 30.000€ sin deducible",
      "Check-in hecho 24h antes + Asesoría personalizada 1 a 1",
    ],
    mensajeWhatsAppBase: `¡Hola! Quiero más información del paquete Smart desde ${usd(TARIFAS_MIGRATORIO_BASE.smart)}`,
  },
  {
    id: "plus-899",
    nombre: "Plan Plus",
    etiqueta: "Salidas Cercanas / Conexión",
    temporada: "Enero, 1ra quincena de Febrero o vuelos con conexión",
    precioUSD: TARIFAS_MIGRATORIO_BASE.plus,
    separaConUSD: inicialSeparacion(TARIFAS_MIGRATORIO_BASE.plus),
    incluye: [
      "Pasaje de avión de ida confirmado en aerolíneas oficiales",
      "Reserva de regreso + Hotel",
      "Seguro médico Schengen de 30.000€",
      "Selección de asiento + Check-in hecho 24h antes",
      "Carpeta física impresa entregada en nuestra sede de Los Olivos",
    ],
    mensajeWhatsAppBase: `¡Hola! Quiero más información del paquete Plus desde ${usd(TARIFAS_MIGRATORIO_BASE.plus)}`,
  },
  {
    id: "full-999",
    nombre: "Plan Full 23 kg",
    etiqueta: "Temporada Alta / Maleta 23 kg",
    temporada: "Diciembre, Julio, Agosto o incluye maleta de 23 kg en bodega",
    precioUSD: TARIFAS_MIGRATORIO_BASE.full,
    separaConUSD: inicialSeparacion(TARIFAS_MIGRATORIO_BASE.full),
    incluye: [
      "Pasaje de avión de ida + Maleta de 23 kg en bodega + 10 kg mano",
      "Reserva del vuelo de regreso",
      "Reserva de hotel confirmada + Seguro médico 30.000€",
      "Check-in, asignación de asiento y cálculo de bolsa de viaje",
      "Atención prioritaria 1 a 1 hasta tu ingreso a Europa",
    ],
    mensajeWhatsAppBase: `¡Hola! Quiero más información del paquete Full con maleta de 23 kg desde ${usd(TARIFAS_MIGRATORIO_BASE.full)}`,
  },
];
