import type React from "react"
import type { Metadata } from "next"
import { Poppins, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-poppins",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Fathiat Abimbola Odutayo | Frontend Developer",
  description:
    "Frontend developer specializing in responsive web applications, React, Next.js, and modern UI design. Building clean, user-friendly digital experiences.",
  keywords: ["Frontend Developer", "React", "Next.js", "Web Development", "UI/UX", "Tailwind CSS"],
  authors: [{ name: "Fathiat Abimbola Odutayo" }],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://fathiat-portfolio.com",
    title: "Fathiat Abimbola Odutayo | Frontend Developer",
    description: "Frontend developer specializing in responsive web applications and modern UI design.",
    siteName: "Fathiat Portfolio",
  },
  icons: {
    icon: [
      {
        url: "/logo-light.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/logo-dark.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/logo-dark.png",
  },
  generator: 'fathiat'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>{`
          :root {
            --font-poppins: ${poppins.variable};
            --font-inter: ${inter.variable};
          }
        `}</style>
      </head>
      <body className={`${poppins.variable} ${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
