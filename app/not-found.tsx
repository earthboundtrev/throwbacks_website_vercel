import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CLOSURE_HEADLINE } from "@/lib/closure-announcement.js"

export default function NotFound() {
  return (
    <div className="container mx-auto py-16 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-6xl md:text-8xl font-bold mb-4 neon-text">404</h1>
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Page not found</h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">{CLOSURE_HEADLINE}</p>
        <p className="text-muted-foreground mb-12">
          This link may be outdated. Head home for our closure announcement and Facebook post.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button className="text-xl py-6 px-8 bg-primary hover:bg-primary/80 text-white font-bold rounded-full shadow-lg transform transition hover:scale-105 pixel-corners">
              Return home
            </Button>
          </Link>
          <Link href="/events">
            <Button className="text-xl py-6 px-8 bg-primary hover:bg-primary/80 text-white font-bold rounded-full shadow-lg transform transition hover:scale-105 pixel-corners">
              Read announcement
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}