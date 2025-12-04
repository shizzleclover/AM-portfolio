import type React from "react"
import type { Metadata } from "next"
// : Importing Urbanist font as requested
import { Urbanist } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Providers } from "@/components/providers"

// : Using Urbanist font instead of Geist
const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
})

export const metadata: Metadata = {
  title: "Murewa Ajala - Technical Product Leader & Developer",
  description:
    "Technical Product Leader specializing in mobile development, web development, and product management. Helping startups turn ideas into scalable products.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${urbanist.className} font-sans antialiased`}>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  )
}
