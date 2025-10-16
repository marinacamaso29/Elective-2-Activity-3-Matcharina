import type React from "react"
import type { Metadata } from "next"
import { Outfit, Caprasimo } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Navigation from "@/components/navigation"
import { Suspense } from "react"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

const caprasimo = Caprasimo({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: [ "400"],
})

export const metadata: Metadata = {
  title: "Matcha Moments - Cozy Cafe Vibes",
  description: "your fave spot for matcha, good vibes, and chill moments",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${outfit.variable} ${caprasimo.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
