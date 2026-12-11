import "@/app/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Inter } from "next/font/google"
import type { Metadata } from "next"
import Header from "./components/Header"
import Footer from "./components/Footer"
import LocationClosingBanner from "./components/LocationClosingBanner"
import { BackgroundDebug } from "./components/BackgroundDebug"
import { CLOSURE_HEADLINE } from "@/lib/closure-announcement.js"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Throwbacks Arcade — Permanently Closed",
  description: `${CLOSURE_HEADLINE} Thank you, Culpeper.`,
  icons: {
    icon: [
      {
        url: "https://pub-ffac2d7c13df4c70bc02719f375f929c.r2.dev/throwbacks_logo_larger.jpg",
        href: "https://pub-ffac2d7c13df4c70bc02719f375f929c.r2.dev/throwbacks_logo_larger.jpg",
      },
    ],
    apple: [
      {
        url: "https://pub-ffac2d7c13df4c70bc02719f375f929c.r2.dev/throwbacks_logo_larger.jpg",
        sizes: "180x180",
        type: "image/jpeg",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={cn(
          "min-h-screen bg-black",
          "bg-background",
          "dark:bg-black",
          inter.className,
        )}
      >
        <BackgroundDebug />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <LocationClosingBanner />
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}