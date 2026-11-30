import type { Metadata, Viewport } from "next";
import { Manrope, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#041E33",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://transampangola.net"),
  title:
    "Trans-AMP Angola, Lda | Transitário, Importação, Exportação & Despacho Aduaneiro",
  description:
    "Empresa angolana de direito privado especializada em transitários, despacho aduaneiro, importação, exportação, contabilidade de comércio exterior e transporte rodoviário monitorizado por GPS.",
  keywords: [
    "Trans-AMP Angola",
    "Transitário Angola",
    "Despachante Aduaneiro Luanda",
    "Importação e Exportação Angola",
    "Logística Portuária Luanda",
    "Contabilidade Comércio Exterior",
  ],
  openGraph: {
    title: "Trans-AMP Angola, Lda — Criamos Soluções Inovadoras",
    description:
      "Transitário, Importação & Exportação em Angola com conexões no Brasil, Portugal e Canadá. +10 milhões de km escoltados com zero incidentes.",
    locale: "pt_AO",
    type: "website",
    siteName: "Trans-AMP Angola, Lda",
    images: [
      {
        url: "/images/logo.png",
        width: 793,
        height: 315,
        alt: "Trans-AMP Angola, Lda — Transitário, Importação & Exportação",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trans-AMP Angola, Lda | Transitário, Importação & Exportação",
    description:
      "Logística marítima, aérea e rodoviária, desembaraço aduaneiro e consultoria fiscal em Luanda e todo território angolano.",
    images: ["/images/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-AO"
      className={`${manrope.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#081E30] font-sans overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
