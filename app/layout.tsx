import type { Metadata } from "next";
import "./globals.css";
import { Manrope, DM_Serif_Display } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
});

export const metadata: Metadata = {
  title: "Sobraê",
  description: "Plataforma de gestão financeira pessoal",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className={`${manrope.variable} ${dmSerif.variable}`}>
        {children}
      </body>
    </html>
  );
}
