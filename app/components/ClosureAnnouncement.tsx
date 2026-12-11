import Link from "next/link"
import {
  CLOSURE_CTA,
  CLOSURE_HEADLINE,
  CLOSURE_LEAD,
  FACEBOOK_ANNOUNCEMENT_POSTS,
} from "@/lib/closure-announcement.js"
import FacebookAnnouncementEmbed from "@/app/components/FacebookAnnouncementEmbed"

type ClosureAnnouncementProps = {
  showHeading?: boolean
}

export default function ClosureAnnouncement({
  showHeading = true,
}: ClosureAnnouncementProps) {
  return (
    <section className="max-w-2xl mx-auto px-4 space-y-6 text-center">
      {showHeading ? (
        <h1 className="text-3xl md:text-4xl font-bold neon-text">{CLOSURE_HEADLINE}</h1>
      ) : (
        <h2 className="text-2xl md:text-3xl font-bold neon-text">{CLOSURE_HEADLINE}</h2>
      )}
      <p className="text-lg text-muted-foreground leading-relaxed">{CLOSURE_LEAD}</p>
      <p className="text-muted-foreground">{CLOSURE_CTA}</p>
      <div className="rounded-lg border border-primary/40 bg-primary/5 px-6 py-6 space-y-8">
        {FACEBOOK_ANNOUNCEMENT_POSTS.map((post) => (
          <div key={post.storyFbid} className="space-y-4">
            <FacebookAnnouncementEmbed embedSrc={post.embedSrc} height={post.embedHeight} />
            <a
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-primary font-semibold underline hover:no-underline"
            >
              Open announcement on Facebook
            </a>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        Follow{" "}
        <Link href="/events" className="text-primary hover:underline">
          our announcement page
        </Link>{" "}
        or connect on{" "}
        <a
          href="https://www.facebook.com/profile.php?id=61556280427238"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          Facebook
        </a>
        ,{" "}
        <a
          href="https://www.instagram.com/throwbacksculpeper/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          Instagram
        </a>
        , and{" "}
        <a
          href="https://www.tiktok.com/@throwbacks_arcade"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          TikTok
        </a>{" "}
        for updates.
      </p>
    </section>
  )
}