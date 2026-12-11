"use client"

import Image from "next/image"
import ClosureAnnouncement from "@/app/components/ClosureAnnouncement"

const BackgroundImage = () => (
  <div className="absolute inset-0 z-0 opacity-30">
    <div
      className="w-full h-full bg-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url("https://pub-ffac2d7c13df4c70bc02719f375f929c.r2.dev/throwbacks_daytime.jpg")`,
        filter: "brightness(0.85)",
      }}
    />
  </div>
)

export default function HeroSection() {
  return (
    <section className="relative py-16 md:py-20 bg-gradient-to-b from-background to-[#FF6B00]/10 overflow-hidden">
      <BackgroundImage />
      <div className="container relative z-10 space-y-10">
        <div className="flex flex-col items-center text-center space-y-4">
          <Image
            src="https://pub-ffac2d7c13df4c70bc02719f375f929c.r2.dev/throwbacks_logo_larger.jpg"
            alt="Throwbacks Arcade"
            width={320}
            height={128}
            className="h-auto w-48 md:w-64"
            priority
          />
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
            Thank you, Culpeper — for the quarters, the parties, and every high score.
          </p>
        </div>
        <ClosureAnnouncement showHeading />
      </div>
    </section>
  )
}