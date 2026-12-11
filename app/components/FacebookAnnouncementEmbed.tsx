"use client"

import { FACEBOOK_POST_EMBED_SRC } from "@/lib/closure-announcement.js"

export default function FacebookAnnouncementEmbed() {
  return (
    <div className="flex justify-center overflow-x-auto">
      <iframe
        src={FACEBOOK_POST_EMBED_SRC}
        width={500}
        height={245}
        style={{ border: "none", overflow: "hidden" }}
        scrolling="no"
        frameBorder={0}
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        title="Throwbacks Arcade closure announcement on Facebook"
      />
    </div>
  )
}