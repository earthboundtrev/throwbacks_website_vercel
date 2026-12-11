import type { Metadata } from "next"
import ClosureAnnouncement from "@/app/components/ClosureAnnouncement"

export const metadata: Metadata = {
  title: "Contact - Throwbacks Arcade",
  description:
    "Throwbacks Arcade is permanently closed. Connect with us on social media for updates.",
}

export default function ContactPage() {
  return (
    <div className="container mx-auto py-16">
      <ClosureAnnouncement />
    </div>
  )
}