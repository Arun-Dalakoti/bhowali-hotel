import { site } from "@/content/site";

/**
 * Video tour of the guest house, in its own section (not part of the photo slider).
 * The video is portrait (filmed on a phone), so it sits in a tall frame beside the text.
 * preload="none": the file downloads only when a guest taps play, which matters on mobile data in the hills.
 *
 * Sizing: the frame is at most 22rem wide, and never taller than the screen space left between the fixed header
 * and the phone Call/WhatsApp bar (100svh minus 12rem), so the video's play and seek controls are never hidden
 * under that bar on small phones. The video column has an explicit width so tablets don't collapse it.
 */
export function VideoTour() {
  const video = site.videoTour;

  return (
    <section id="video" className="bg-paper py-20 md:py-28">
      <div className="shell grid items-center gap-12 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:gap-20">
        <div className="max-w-xl">
          <h2 className="font-display font-semibold tracking-tight text-4xl md:text-5xl">
            {video.title}
          </h2>
          <p className="mt-4 text-lg text-stone">{video.lead}</p>
        </div>

        <div className="mx-auto w-full max-w-[min(22rem,calc((100svh_-_12rem)*9/16))] md:order-first">
          <div className="aspect-9/16 overflow-hidden rounded-card bg-pine-950 shadow-lift">
            <video
              className="size-full object-cover"
              src={video.src}
              poster={video.poster}
              aria-label={video.alt}
              controls
              playsInline
              preload="none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
