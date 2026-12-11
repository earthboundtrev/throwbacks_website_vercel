import {
  CLOSURE_HEADLINE,
  FACEBOOK_PERMALINK,
} from "@/lib/closure-announcement.js"

export default function LocationClosingBanner() {
  return (
    <div className="w-full bg-primary text-primary-foreground border-b border-primary/80">
      <div className="container mx-auto px-4 py-3 text-center space-y-1">
        <p className="text-sm sm:text-base font-semibold leading-snug">
          {CLOSURE_HEADLINE}{" "}
          <a
            href={FACEBOOK_PERMALINK}
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold hover:no-underline"
          >
            Read more on Facebook
          </a>
        </p>
      </div>
    </div>
  )
}