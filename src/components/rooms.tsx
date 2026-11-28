import { site } from "@/content/site";
import { CallButton, WhatsAppButton } from "./contact-buttons";
import { PhotoSlider } from "./photo-slider";

/** Photos of the rooms and the guest house. Room types and prices are confirmed on a call, not listed here. */
export function Rooms() {
  return (
    <section id="rooms" className="shell py-20 md:py-28">
      <div className="max-w-2xl">
        <h2 className="font-display font-semibold tracking-tight text-4xl md:text-5xl">{site.sections.rooms.title}</h2>
        <p className="mt-4 text-lg text-stone">{site.sections.rooms.lead}</p>
      </div>

      <div className="mt-12">
        <PhotoSlider photos={site.photos} />
      </div>

      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <CallButton />
        <WhatsAppButton />
      </div>
    </section>
  );
}
