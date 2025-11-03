import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEO AI Fashion – Virtual Fitting Room",
  description: "Crafted by AI, Worn By Kings. Experience luxury fashion with AI-powered virtual fitting room and color advisor.",
  keywords: "AI fashion, virtual fitting room, color advisor, luxury fashion, LEO AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
