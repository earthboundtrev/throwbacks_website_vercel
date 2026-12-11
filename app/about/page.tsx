import Image from "next/image"
import type { Metadata } from "next"
import ClosureAnnouncement from "@/app/components/ClosureAnnouncement"
import { CLOSURE_LEAD } from "@/lib/closure-announcement.js"

export const metadata: Metadata = {
  title: "About - Throwbacks Arcade",
  description: "Throwbacks Arcade served Culpeper, Virginia and will not be reopening.",
}

export default function AboutPage() {
  return (
    <div className="container mx-auto py-16 space-y-12">
      <div className="flex justify-center">
        <Image
          src="https://pub-ffac2d7c13df4c70bc02719f375f929c.r2.dev/throwbacks_logo_larger.jpg"
          alt="Throwbacks Arcade Logo"
          width={800}
          height={320}
          priority
        />
      </div>
      <div className="max-w-3xl mx-auto space-y-6 text-center px-4">
        <h1 className="text-4xl font-bold neon-text">About Throwbacks Arcade</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">{CLOSURE_LEAD}</p>
        <p className="text-muted-foreground">
          We opened in July 2024 in downtown Culpeper to share the joy of classic arcade and pinball
          culture. While our doors are closed for good, we are grateful for every friend, family
          celebration, and community night that walked through them.
        </p>
      </div>
      <ClosureAnnouncement showHeading={false} />
    </div>
  )
}