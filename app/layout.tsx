import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sobraê",
  description: "Plataforma de gestão financeira pessoal",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
