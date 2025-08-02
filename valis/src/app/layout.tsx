import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ClerkProvider } from "@clerk/nextjs"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Valis - AI-Powered Software Builder",
  description: "Transform your ideas into functional software with the power of AI. Build websites, tools, and SaaS applications in minutes.",
  keywords: ["AI", "software builder", "no-code", "development", "automation"],
  authors: [{ name: "Valis Team" }],
  openGraph: {
    title: "Valis - AI-Powered Software Builder",
    description: "Transform your ideas into functional software with the power of AI.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang="en" className="dark">
        <body className={inter.className}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  )
}
