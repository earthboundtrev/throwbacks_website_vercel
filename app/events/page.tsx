import type { Metadata } from "next"
import ClosureAnnouncement from "@/app/components/ClosureAnnouncement"

export const metadata: Metadata = {
  title: "Announcement - Throwbacks Arcade",
  description:
    "Throwbacks Arcade will not be reopening. Read our closure announcement.",
}

export default function EventsPage() {
  return (
    <div className="container mx-auto py-16">
      <ClosureAnnouncement />
    </div>
  )
}