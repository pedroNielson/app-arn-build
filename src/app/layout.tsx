import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fontes dentro do projeto (OFL, via Fontsource): o build não depende do Google Fonts,
// que às vezes falha no GitHub Actions ("An error occurred in next/font").
const unbounded = localFont({
  src: "./fonts/unbounded-latin-var.woff2",
  variable: "--font-unbounded",
  weight: "200 900",
  display: "swap",
});
const instrument = localFont({
  src: "./fonts/instrument-sans-latin-var.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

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
