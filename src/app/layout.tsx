import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vetinfo, prontuário digital veterinário individual",
  description:
    "O prontuário digital pensado para o veterinário e o estudante: registre atendimentos com SOAP, acompanhe o histórico clínico de cada paciente e compartilhe com segurança. Entre na lista de espera.",
  openGraph: {
    title: "Vetinfo, prontuário digital veterinário individual",
    description:
      "Registre atendimentos com rapidez, mantenha o histórico completo de cada paciente e compartilhe de forma controlada e consentida.",
    type: "website",
    locale: "pt_BR",
    siteName: "Vetinfo",
  },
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
      <body className="min-h-full bg-background font-sans text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
