import type { Metadata } from "next"
import { Schibsted_Grotesk } from "next/font/google"
import "./globals.css"

const main = Schibsted_Grotesk({ variable: "--font-main", subsets: ["latin"] })

const title = "Kannan Dharmalingam: safe AI coding and AI delivery for software teams"
const description =
  "CTO with 16+ years in software, mostly for banks and lenders. Claude Code setup for teams, review of code built with AI, and AI features that reach production."

export const metadata: Metadata = {
  metadataBase: new URL("https://kannajune.github.io"),
  title,
  description,
  authors: [{ name: "Kannan Dharmalingam", url: "https://kannajune.github.io" }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Kannan Dharmalingam", title, description },
  twitter: { card: "summary_large_image", title, description },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={main.variable}>{children}</body>
    </html>
  )
}
