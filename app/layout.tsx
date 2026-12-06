import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { AplicadorAjustes } from "@/components/lana/AplicadorAjustes";
import "./globals.css";
import "./escenas.css";
import "./lector.css";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  title: "El Consultorio de Lana",
  description: "El misterio de las 12 muelitas doradas. Donde las sonrisas se tejen con cariño.",
  robots: { index: false, follow: false }, // hasta que la autora autorice la publicación
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4ebdd",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>
        <AplicadorAjustes />
        {children}
      </body>
    </html>
  );
}
