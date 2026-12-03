import type { Metadata, Viewport } from "next";
import "@fontsource-variable/nunito/wght.css";
import "@fontsource/fredoka/latin-500.css";
import "@fontsource/fredoka/latin-ext-500.css";
import "@fontsource/fredoka/latin-600.css";
import "@fontsource/fredoka/latin-ext-600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "xShield Pet — Petshoplar için online mağaza ve stok takibi", template: "%s" },
  description:
    "Petshopunuzu dakikalar içinde internete taşıyın: online mağaza, barkodlu kasa, stok ve son kullanma tarihi takibi, kendi kuryenizle teslimat.",
  metadataBase: new URL(process.env.APP_URL ?? "http://localhost:3000"),
};

export const viewport: Viewport = { themeColor: "#f05a30", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
