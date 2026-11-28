/**
 * Everything the website says lives in this one file: details, section headings, button labels and FAQs.
 */

export type RoomMedia =
  | { type: "image"; src: string; alt: string }
  // Ready for later: add a room video by using this shape instead of an image.
  | { type: "video"; src: string; poster: string; alt: string };

/**
 * Photo credit, required by Creative Commons licences. Leave as null for your own photos.
 * Kainchi Dham and Ghorakhal photos are public domain (CC0) from Wikimedia Commons, so no credit is needed:
 * https://commons.wikimedia.org/wiki/File:Neeb_karoli_baba_temple_IMG_2025_05_17_15_16_31.jpg (Pushkar2016)
 * https://commons.wikimedia.org/wiki/File:Golu_Ghorakhal.JPG (Ritesh Sagar)
 */
export type PhotoCredit = { text: string; href: string } | null;

export type Photo = { caption: string; media: RoomMedia };

/**
 * Road distances from the guest house (pin: 29.3841973, 79.5156651), worked out with OpenStreetMap routing
 * in Nov 2026. Change a number here and every place that mentions it (hero, temples, FAQs, search snippet) follows.
 * Ghorakhal is approximate: routing could not reach the temple itself, so it uses the usual 4–5 km road distance.
 */
const km = {
  ghorakhal: 5,
  kainchi: 8,
  bhimtal: 9,
  nainital: 11,
  kathgodam: 29,
  pantnagar: 67,
} as const;

export const site = {
  name: "The Kainchi Abode",
  kind: "Guest house",
  town: "Bhowali",
  region: "Nainital district, Uttarakhand",
  // Live address (used for link previews, the sitemap and search engines). No trailing slash.
  url: "https://bhowali-hotel.vercel.app",
  // true: search engines may list the site. Set to false to hide it from search again.
  launched: true,
  copyrightYear: 2026,

  phone: {
    display: "+91 83848 18281",
    e164: "+918384818281",
  },
  whatsapp: {
    // Country code + number, digits only, no "+"
    number: "918384818281",
    // Already typed in the chat when a guest taps a WhatsApp button. Kept short: the hotel calls back for dates and guests.
    defaultMessage: "Namaste! I would like to book a room at The Kainchi Abode, Bhowali. Please call me back.",
  },
  // As written on the guest house's signboard.
  address: "Malli Bazar, near Bhowali Temple, Bhowali, Nainital, Uttarakhand 263132",
  // The guest house's exact pin on Google Maps.
  geo: { lat: 29.3841973, lng: 79.5156651 },
  mapsUrl: "https://www.google.com/maps?q=29.3841973,79.5156651&z=17",

  // Google search result and link previews (WhatsApp, Facebook). Keep the description under about 160 characters.
  seo: {
    title: "The Kainchi Abode, Bhowali: rooms near Kainchi Dham and Ghorakhal temple",
    description: `Guest house rooms in Malli Bazar, Bhowali, about ${km.kainchi} km from Kainchi Dham and ${km.ghorakhal} km from the Ghorakhal Golu Devta temple. Parking available. Call to book.`,
  },

  // Header menu. Each href points to a section id on the page.
  nav: [
    { href: "#rooms", label: "Rooms" },
    { href: "#video", label: "Video tour" },
    { href: "#temples", label: "Temples" },
    { href: "#location", label: "Getting here" },
    { href: "#contact", label: "Contact" },
  ],

  buttons: {
    call: "Call to book",
    callShort: "Call", // phone action bar
    whatsapp: "WhatsApp us",
    whatsappShort: "WhatsApp", // phone action bar
    maps: "Open in Google Maps",
  },

  // Section headings and intro text, in page order.
  sections: {
    rooms: {
      title: "Rooms",
      lead: "Simple rooms with a double bed and an attached bathroom, in the middle of Bhowali. Call us and we will tell you which rooms are free and the price.",
    },
    temples: {
      title: "Three temples: one next door, two a short drive away",
      lead: "Most of our guests come for darshan. Bhowali's Devi Mandir is right beside the guest house, and from Bhowali you can reach Kainchi Dham or Ghorakhal early, before the crowds, and be back for lunch.",
    },
    amenities: { title: "What your stay includes" },
    gettingHere: {
      title: "Getting here",
      lead: "Bhowali is where the hill roads meet: the routes to Nainital, Bhimtal, Almora and Ramgarh all pass through the town. That makes it a practical base for Kainchi Dham and the Ghorakhal temple.",
      distancesNote: "Approximate road distances from the guest house.",
    },
    faq: { title: "Questions guests ask" },
    contact: {
      title: "Call us to book your room",
      lead: "Give us a call and we will tell you which rooms are free and the rate. You can also send a WhatsApp message and we will call you back.",
      phoneLabel: "Phone",
      addressLabel: "Address",
    },
  },

  // Photo slider controls (mostly read out by screen readers).
  slider: {
    label: "Photos of the guest house",
    previous: "Previous photo",
    next: "Next photo",
    play: "Play",
    pause: "Pause",
    showPhoto: "Show photo",
  },

  // The strip under the hero buttons: guest house in the middle, a temple on each side.
  routeStrip: {
    label: "Distance from the guest house to each temple",
    here: "You stay here",
    between: "Next door to Devi Mandir",
  },

  hero: {
    place: "Bhowali, near Nainital",
    title: `Stay in Bhowali. Kainchi Dham is ${km.kainchi}\u00a0km up the road.`,
    lead: "Clean, quiet rooms for families and devotees visiting Kainchi Dham and the Ghorakhal Golu Devta temple.",
    image: {
      src: "/images/hero-kainchi-wide.jpg",
      // Taller crop shown on phones.
      mobileSrc: "/images/hero-kainchi-mobile.jpg",
      alt: "Kainchi Dham's red and yellow temple and white shikhara, set among forested hills",
    },
  },

  // Road distance and drive time from the guest house. Times allow for hill roads and bazaar traffic.
  route: [
    { name: "Ghorakhal Golu Devta temple", distance: `about ${km.ghorakhal} km`, time: "about 15 minutes by road" },
    { name: "Kainchi Dham", distance: `about ${km.kainchi} km`, time: "about 20 minutes by road" },
  ],

  /**
   * Photos of the guest house. Room types and prices are not listed: guests confirm those on a call.
   * To add a photo: put the file in public/images/ and add a line here.
   * To add a video later: { type: "video", src: "/videos/room.mp4", poster: "/images/room-circles.jpg", alt: "..." }
   */
  photos: [
    {
      caption: "Double-bed room",
      media: { type: "image", src: "/images/room-circles.jpg", alt: "Guest room with a double bed, a side cabinet and a black and white tiled floor" },
    },
    {
      caption: "Balcony seating",
      media: { type: "image", src: "/images/balcony.jpg", alt: "Balcony with a green table and two chairs in the morning sun" },
    },
    {
      caption: "Room with a window to the street",
      media: { type: "image", src: "/images/room-chevron.jpg", alt: "Guest room with a double bed beside a curtained window" },
    },
    {
      caption: "Balcony looking over the bazaar",
      media: { type: "image", src: "/images/balcony-view.jpg", alt: "Balcony with a red table and chair, looking over rooftops to a wooded hill" },
    },
    {
      caption: "Room with attached bathroom",
      media: { type: "image", src: "/images/room-chevron-wide.jpg", alt: "Guest room with a double bed and the door to its attached bathroom" },
    },
    {
      caption: "Attached bathroom with geyser",
      media: { type: "image", src: "/images/bathroom.jpg", alt: "Bathroom with a western toilet, a shower and a water heater" },
    },
    {
      caption: "Double-bed room from the door",
      media: { type: "image", src: "/images/room-circles-door.jpg", alt: "Guest room seen from its doorway, with a double bed and a doormat" },
    },
    {
      caption: "Corridor outside the rooms",
      media: { type: "image", src: "/images/corridor.jpg", alt: "Covered corridor with a patterned tile floor and a white railing" },
    },
    {
      caption: "Reception",
      media: { type: "image", src: "/images/reception.jpg", alt: "Glass door of the reception with the guest house phone number on it" },
    },
    {
      caption: "The guest house in Malli Bazar",
      media: { type: "image", src: "/images/exterior.jpg", alt: "Front of The Kainchi Abode guest house, with its signboard on the balcony" },
    },
  ] satisfies Photo[],

  /** Video tour, shown in its own section below the photos. Portrait (phone) video. */
  videoTour: {
    title: "Walk through the guest house",
    lead: "A short tour filmed on a phone: the stairs, a double-bed room, the attached bathroom, the balconies and the view over Bhowali.",
    src: "/videos/walkthrough.mp4",
    poster: "/images/walkthrough-poster.jpg",
    alt: "Video walk-through of the guest house: stairs, rooms, attached bathrooms, balconies and the corridor",
  },

  temples: [
    {
      name: "Kainchi Dham",
      nameHindi: "कैंची धाम",
      distance: `About ${km.kainchi} km from the guest house`,
      image: { src: "/images/kainchi-dham-temple.jpg", alt: "The red and yellow temple of Kainchi Dham among trees, with the ashram buildings behind" },
      // For a Wikimedia Commons photo: { text: "Photo: Author name, CC BY-SA 4.0", href: "<the photo's Commons page>" }
      credit: null as PhotoCredit,
      body: "The ashram of Neem Karoli Baba stands on the Nainital to Almora road, a short drive from Bhowali. Devotees come all year, and in very large numbers for the annual bhandara on 15 June.",
      tip: "Rooms in Bhowali fill early around 15 June and on long weekends. Call ahead.",
    },
    {
      name: "Ghorakhal Golu Devta temple",
      nameHindi: "घोड़ाखाल गोलू देवता मंदिर",
      distance: `About ${km.ghorakhal} km from the guest house`,
      image: { src: "/images/ghorakhal-shrine.jpg", alt: "The Golu Devta shrine at Ghorakhal, with brass bells at the entrance and a devotee praying" },
      credit: null as PhotoCredit,
      body: "Golu Devta is worshipped across Kumaon as the god of justice. Devotees leave written petitions here and tie a bell when a wish is granted, which is why the temple is covered in thousands of bells.",
      tip: "An easy visit before breakfast or on your way back from Kainchi Dham.",
    },
    {
      name: "Devi Mandir, Bhowali",
      nameHindi: "देवी मंदिर, भवाली",
      distance: "Right next to the guest house",
      image: { src: "/images/devi-mandir.jpg", alt: "Red and white Devi Mandir on the Haldwani to Bhowali road, with its gate and a sign reading Devi Mandir, Bhowali" },
      credit: null as PhotoCredit,
      body: "Bhowali's own Devi temple, more than a hundred years old, stands on the Haldwani to Bhowali road a few steps from the guest house. People from the town stop here for darshan through the day.",
      tip: "No car needed: walk over in the morning or the evening.",
    },
  ],

  // Confirmed by the owner (Nov 2026). Add more here if anything new is offered.
  amenities: [
    { name: "Hot water", detail: "A geyser in the attached bathroom." },
    { name: "Wi-Fi", detail: "Available for guests." },
    { name: "Balcony seating", detail: "A table and chairs outside, in the morning sun." },
    { name: "Attached bathroom", detail: "With a western toilet and a shower." },
    { name: "In the bazaar", detail: "Shops and taxis are a few steps away in Malli Bazar." },
    { name: "CCTV", detail: "Cameras in the common areas." },
    { name: "Parking", detail: "Parking available for guests." },
    { name: "Cars for your trip", detail: "We can book a car for your temple visits and sightseeing. Ask when you call." },
  ],

  // Shown in "Getting here". Numbers come from `km` at the top of this file.
  distances: [
    { place: "Devi Mandir, Bhowali", km: "Next door" },
    { place: "Ghorakhal Golu Devta temple", km: `${km.ghorakhal} km` },
    { place: "Kainchi Dham", km: `${km.kainchi} km` },
    { place: "Bhimtal lake", km: `${km.bhimtal} km` },
    { place: "Nainital (Tallital)", km: `${km.nainital} km` },
    { place: "Kathgodam railway station", km: `${km.kathgodam} km` },
    { place: "Pantnagar airport", km: `${km.pantnagar} km` },
  ],

  faqs: [
    {
      q: "How far is Kainchi Dham from the guest house?",
      a: `About ${km.kainchi} km. The drive usually takes about 20 minutes on the Nainital to Almora road.`,
    },
    {
      q: "How do I book a room?",
      a: "Call us and we will tell you which rooms are free and the price. You can also send a WhatsApp message and we will call you back.",
    },
    {
      q: "Which is the nearest railway station and airport?",
      a: `Kathgodam is the nearest railway station, about ${km.kathgodam} km away. Pantnagar is the nearest airport, about ${km.pantnagar} km away. Taxis and buses run from both, and we can book a car for you.`,
    },
    {
      q: "When is Kainchi Dham most crowded?",
      a: "Around the annual bhandara on 15 June, and on weekends and public holidays. Book your room early for those dates.",
    },
  ],
} as const;
