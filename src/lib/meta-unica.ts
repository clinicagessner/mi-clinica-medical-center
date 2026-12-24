import type { Metadata } from "next";
import unicos from "./meta-unicos.json";

// Títulos y metas propios de las páginas que compartían <title> o descripción con otra clínica de la red
// (24-dic-2026). Clave: "<locale>|<services|blog>|<slug>". El H1 y el contenido no cambian.
const UNICOS = unicos as Record<string, { t?: string; d?: string }>;

export function metaUnica(meta: Metadata, tipo: "services" | "blog", locale: string, slug: string): Metadata {
  const o = UNICOS[`${locale}|${tipo}|${slug}`];
  if (!o) return meta;
  const extra = { ...(o.t ? { title: o.t } : {}), ...(o.d ? { description: o.d } : {}) };
  return {
    ...meta,
    ...(o.t ? { title: { absolute: o.t } } : {}),
    ...(o.d ? { description: o.d } : {}),
    ...(meta.openGraph ? { openGraph: { ...meta.openGraph, ...extra } } : {}),
    ...(meta.twitter ? { twitter: { ...meta.twitter, ...extra } } : {}),
  };
}
