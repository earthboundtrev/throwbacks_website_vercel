import type { Metadata } from "next"
import ClosureAnnouncement from "@/app/components/ClosureAnnouncement"

export const metadata: Metadata = {
  title: "Parties - Throwbacks Arcade",
  description:
    "Throwbacks Arcade is permanently closed. Party bookings are no longer available.",
}

export default function PartyPage() {
  return (
    <div className="container mx-auto py-16">
      <ClosureAnnouncement />
    </div>
  )
}