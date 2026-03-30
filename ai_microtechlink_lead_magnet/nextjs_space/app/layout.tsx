
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  title: "AI Microtechlink — Free AI Implementation Roadmap",
  description: "Get your free AI implementation roadmap. Tell us about your process or problem and receive a polished roadmap within 3-5 minutes.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "AI Microtechlink — Free AI Implementation Roadmap",
    description: "Get your free AI implementation roadmap. Tell us about your process or problem and receive a polished roadmap within 3-5 minutes.",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Microtechlink — Free AI Implementation Roadmap",
    description: "Get your free AI implementation roadmap. Tell us about your process or problem and receive a polished roadmap within 3-5 minutes.",
    images: ["/og-image.png"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
