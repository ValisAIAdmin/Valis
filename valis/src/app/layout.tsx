import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Valis - AI-Powered Software Builder",
  description: "Transform your ideas into functional software with the power of AI. Build websites, tools, and SaaS applications in minutes, not hours.",
  keywords: ["AI", "software builder", "no-code", "development", "automation"],
  authors: [{ name: "Valis Team" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#8B5CF6",
  openGraph: {
    title: "Valis - AI-Powered Software Builder",
    description: "Transform your ideas into functional software with the power of AI.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Valis - AI-Powered Software Builder",
    description: "Transform your ideas into functional software with the power of AI.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
