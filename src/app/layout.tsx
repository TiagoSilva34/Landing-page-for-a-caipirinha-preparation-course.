import type { Metadata, Viewport } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Mestre das Caipirinhas | +200 Receitas de Drinks Profissionais",
  description:
    "Aprenda a preparar mais de 200 drinks, caipirinhas e coqueteis incriveis. Receitas passo a passo com fotos. Do classico ao premium.",
  keywords: [
    "caipirinha",
    "drinks",
    "coqueteis",
    "receitas de drinks",
    "bartender",
    "curso de drinks",
  ],
  openGraph: {
    title: "Mestre das Caipirinhas | +200 Receitas de Drinks",
    description:
      "Aprenda a preparar mais de 200 drinks incriveis com receitas passo a passo.",
    type: "website",
    locale: "pt_BR",
  },
}

export const viewport: Viewport = {
  themeColor: "#1a1a2e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
