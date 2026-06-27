import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chapa tu Chamba - Entrena tu perfil. Sube de nivel.",
  description: "Plataforma gamificada de empleabilidad para estudiantes universitarios. Entrena tu perfil, sube de nivel y chapa tu primera chamba.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
