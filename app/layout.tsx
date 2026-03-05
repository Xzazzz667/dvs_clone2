import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Data VoIP Solutions – Opérateur Wholesale Voix & SIP",
    template: "%s | Data VoIP Solutions",
  },
  description:
    "Infrastructure voix wholesale pour opérateurs, revendeurs et plateformes IA. Carrier SIP haute capacité, terminaison VoIP A–Z, tarifs dégressifs. Opérateur déclaré en France.",
  keywords: [
    "wholesale voip",
    "carrier sip",
    "terminaison voip",
    "opérateur voix",
    "SIP trunk",
    "minutes voix",
    "BYOC",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
