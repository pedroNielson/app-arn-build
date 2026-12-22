import type { Metadata } from "next";
import { Unbounded, Instrument_Sans } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded", weight: ["700", "900"] });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });

// Endereço público do site, usado nas imagens de compartilhamento (WhatsApp, redes sociais).
// Ao migrar para o domínio próprio, defina NEXT_PUBLIC_SITE_URL=https://arnenergia.com
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pedronielson.github.io";
const title = "ARN Soluções Energéticas | Energia solar e engenharia elétrica em Goiânia";
const description =
  "Energia solar para residências, empresas, agronegócio e prefeituras, além de redes, subestações e engenharia do proprietário em Goiânia e região. Peça seu orçamento gratuito.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "pt_BR", siteName: "ARN Soluções Energéticas" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${unbounded.variable} ${instrument.variable}`}>
      <head>
        <noscript><style>{"[data-reveal]{opacity:1!important}"}</style></noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
