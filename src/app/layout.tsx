import type { Metadata } from "next";
import { Figtree, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import { LenisProvider } from "@/components/lenis-provider";
import { BUSINESS } from "@/data/business";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const petricorCaligrafia = localFont({
  src: "../../public/fonts/PetricorCaligrafia.woff2",
  variable: "--font-caligrafia",
  weight: "100 600",
  display: "swap",
});

const petricor = localFont({
  src: "../../public/fonts/Petricor.woff2",
  variable: "--font-handwriting",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BUSINESS.legalName} | São Sebastião e Litoral Norte SP (24h)`,
  description:
    "Instalação e manutenção de ar-condicionado credenciada multimarcas e serviços elétricos em São Sebastião, Ilhabela, Caraguatatuba e Ubatuba. Nota 5,0 ★ no Google e atendimento 24 horas.",
  keywords: [
    "ar condicionado São Sebastião",
    "Litoservice Ar condicionado e Elétrica",
    "instalação ar condicionado Litoral Norte SP",
    "manutenção ar condicionado Ilhabela",
    "eletricista São Sebastião",
    "ar condicionado 24 horas São Sebastião",
  ],
  openGraph: {
    title: `${BUSINESS.legalName} · Nota 5,0 ★ no Litoral Norte SP`,
    description:
      "Mais de 10 anos cuidando da climatização e elétrica de imóveis em São Sebastião, Ilhabela, Caraguatatuba e Ubatuba. Atendimento 24 horas.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: BUSINESS.legalName,
    telephone: "+5512988101488",
    areaServed: BUSINESS.cities.map((city) => ({
      "@type": "City",
      name: `${city} - SP`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "12",
    },
  };

  return (
    <html
      lang="pt-BR"
      className={`${figtree.variable} ${instrumentSerif.variable} ${petricorCaligrafia.variable} ${petricor.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
