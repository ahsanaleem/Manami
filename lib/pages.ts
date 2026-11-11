import type { Metadata } from "next";
import { content } from "./content";

/** Browser tab title for an inner page. Providers.tsx uses the same format when the language changes. */
export const pageTitle = (label: string) => `${label} · Manami`;

/** Server metadata for an inner page, named after its nav link. The description is English, like the rest of the server HTML. */
export function pageMetadata(href: string, description: string): Metadata {
  const label = content.nav.links.find((l) => l.href === href)?.label ?? "Manami";
  const title = pageTitle(label);
  return {
    title,
    description,
    alternates: { canonical: href },
    openGraph: { title, description, url: href },
    twitter: { title, description },
  };
}
