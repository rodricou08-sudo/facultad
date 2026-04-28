import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Modelo Equipamientos | Personal Shopper IA",
  description:
    "Asistente inteligente que diseña tu oficina perfecta. Muebles de oficina a medida en Montevideo, Uruguay.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-navy-900 antialiased">{children}</body>
    </html>
  );
}
