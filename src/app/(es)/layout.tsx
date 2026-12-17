import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { RootDocument } from "@/components/layout/RootDocument";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("es");

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1421" },
  ],
};

export default function SpanishRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <RootDocument locale="es">{children}</RootDocument>;
}
