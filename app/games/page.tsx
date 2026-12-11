import type { Metadata } from "next"
import ClosureAnnouncement from "@/app/components/ClosureAnnouncement"

export const metadata: Metadata = {
  title: "Games - Throwbacks Arcade",
  description: "Throwbacks Arcade is permanently closed and will not be reopening.",
}

export default function GamesPage() {
  return (
    <div className="container mx-auto py-16">
      <ClosureAnnouncement />
    </div>
  )
}