import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AlphaSites — Sitios web que convierten",
  description:
    "Diseñamos y desarrollamos sitios web profesionales para negocios que quieren crecer online. Tiendas, portfolios, landing pages y más.",
  keywords: ["diseño web", "desarrollo web", "sitios web profesionales", "AlphaSites"],
  openGraph: {
    title: "AlphaSites — Sitios web que convierten",
    description:
      "Diseñamos y desarrollamos sitios web profesionales para negocios que quieren crecer online.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-text antialiased overflow-x-hidden">
        <div className="noise" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
