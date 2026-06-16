import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portal Tutorial Studio",
  description: "Gerador de vídeos tutoriais passo a passo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
