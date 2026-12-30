import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { origin } from "@/lib/workshop"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair", preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  icons: { icon: "/vc.svg" },
  title: "Veny Cars",
}
 
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
