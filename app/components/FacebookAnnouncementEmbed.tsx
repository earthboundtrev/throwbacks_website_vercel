"use client"

type FacebookAnnouncementEmbedProps = {
  embedSrc: string
  height: number
  title?: string
}

export default function FacebookAnnouncementEmbed({
  embedSrc,
  height,
  title = "Throwbacks Arcade announcement on Facebook",
}: FacebookAnnouncementEmbedProps) {
  return (
    <div className="flex justify-center overflow-x-auto w-full">
      <iframe
        src={embedSrc}
        width={500}
        height={height}
        style={{ border: "none", overflow: "hidden", maxWidth: "100%" }}
        scrolling="no"
        frameBorder={0}
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        title={title}
      />
    </div>
  )
}