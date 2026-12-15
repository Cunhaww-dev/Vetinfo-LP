import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.css";
import { StructuredData } from "@/components/layout/StructuredData";
import { SITE_URL } from "@/lib/site";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const title = "VetInfo, prontuário digital veterinário individual";
const description =
  "Prontuário veterinário online para o veterinário e o estudante: atendimentos em SOAP, vacinas, medicações e o histórico de cada paciente. Área grátis para o tutor do pet.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "VetInfo",
  keywords: [
    "VetInfo",
    "prontuário veterinário",
    "prontuário digital veterinário",
    "software veterinário",
    "SOAP veterinário",
    "carteira de vacinas pet",
    "histórico do pet",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    locale: "pt_BR",
    siteName: "VetInfo",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${publicSans.variable} h-full scroll-smooth scroll-pt-24`}
    >
      <body className="min-h-full bg-surface font-sans text-text-primary antialiased">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
