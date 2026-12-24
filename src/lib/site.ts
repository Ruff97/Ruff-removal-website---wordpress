export const SITE = {
  name: "Ruff Removal Co.",
  legalName: "Ruff Removal Co.",
  tagline: "We Haul the Ruff Stuff. You Reclaim Your Space.",
  url: "https://ruffremovalco.com",
  phoneDisplay: "(425) 522-3063",
  phoneTel: "+14255223063",
  phoneSms: "+14255223063",
  email: "ruffremovalco@gmail.com",
  hours: "Open 24 hours, 7 days a week",
  city: "Bothell",
  region: "WA",
  area: "Snohomish and King counties",
  bookingUrl:
    "https://app.autopilotapp.io/booking/ruff-removal-co/c8c43568-4b32-44cd-aecf-082203716cd5",
  description:
    "Veteran-owned, family-run junk removal in Bothell, WA serving Snohomish and King counties. Licensed and insured. Open 24 hours, 7 days a week.",
} as const;

export const NAV = [
  { href: "/services/", label: "Services" },
  { href: "/service-areas/", label: "Service Areas" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/junk-gallery/", label: "Gallery" },
  { href: "/about-us/", label: "About" },
  { href: "/faqs/", label: "FAQs" },
  { href: "/contact-us/", label: "Contact" },
] as const;

export const SERVICES = [
  {
    slug: "property-cleanouts",
    title: "Property Cleanouts",
    href: "/property-cleanouts/",
    image: "/images/services/property-cleanouts.webp",
    alt: "Property cleanout by Ruff Removal Co.",
    summary:
      "Full-service cleanouts for homes, rentals, estates, and foreclosures. We remove everything from furniture to general clutter and leave the space clean and ready for what’s next.",
  },
  {
    slug: "demolition-hauling",
    title: "Demolition & Hauling",
    href: "/demolition-hauling/",
    image: "/images/services/demolition.webp",
    alt: "Shed demolition and debris hauling",
    summary:
      "Light demolition services for sheds, decks, fences, and more, plus full debris removal. We handle the teardown and clean up so you don’t have to hire multiple contractors.",
  },
  {
    slug: "construction-debris-removal",
    title: "Construction Debris Removal",
    href: "/construction-debris-removal/",
    image: "/images/services/construction.webp",
    alt: "Construction debris removal",
    summary:
      "Fast and reliable removal of construction and renovation waste. We haul away drywall, wood, flooring, and other materials to keep your job site clean and on schedule.",
  },
  {
    slug: "outdoor-yard-cleanup",
    title: "Outdoor & Yard Cleanup",
    href: "/outdoor-yard-cleanup/",
    image: "/images/services/yard.webp",
    alt: "Yard debris cleanup",
    summary:
      "Clearing out yard debris, branches, old outdoor items, and more. Whether it’s a seasonal cleanup or a landscaping project, we’ll get your outdoor space back in shape.",
  },
  {
    slug: "specialty-item-removal",
    title: "Specialty Item Removal",
    href: "/specialty-item-removal/",
    image: "/images/services/specialty.webp",
    alt: "Specialty item removal including trampolines and bulky pieces",
    summary:
      "Safe removal of heavy or hard-to-move items like mattresses, appliances, pianos, hot tubs, furniture, electronics, and more. We handle the heavy lifting and proper disposal.",
  },
  {
    slug: "eco-friendly-junk-removal",
    title: "Eco-Friendly Junk Removal",
    href: "/eco-friendly-junk-removal/",
    image: "/images/services/eco.webp",
    alt: "Donation drop off after a junk removal job",
    summary:
      "We focus on responsible disposal by donating usable items and recycling whenever possible, helping reduce waste and support the community.",
  },
] as const;

export const SPECIALTY_SERVICES = [
  { href: "/hot-tub-removal/", label: "Hot Tub Removal" },
  { href: "/appliance-removal/", label: "Appliance Removal" },
  { href: "/mattress-removal/", label: "Mattress Removal" },
  { href: "/hoarding-cleanup/", label: "Hoarding Cleanup" },
  { href: "/estate-cleanouts/", label: "Estate Cleanouts" },
  { href: "/shed-and-deck-removal/", label: "Shed and Deck Removal" },
] as const;

export const CITIES = [
  { slug: "bothell-junk-removal", name: "Bothell", href: "/bothell-junk-removal/" },
  { slug: "lynnwood-wa", name: "Lynnwood", href: "/lynnwood-wa/" },
  { slug: "woodinville-wa", name: "Woodinville", href: "/woodinville-wa/" },
  { slug: "mill-creek-wa", name: "Mill Creek", href: "/mill-creek-wa/" },
  { slug: "redmond-wa", name: "Redmond", href: "/redmond-wa/" },
  { slug: "bellevue-wa", name: "Bellevue", href: "/bellevue-wa/" },
  { slug: "everett-wa", name: "Everett", href: "/everett-wa/" },
  { slug: "kirkland-wa", name: "Kirkland", href: "/kirkland-wa/" },
  { slug: "kenmore-wa", name: "Kenmore", href: "/kenmore-wa/" },
  { slug: "edmonds-wa", name: "Edmonds", href: "/edmonds-wa/" },
  { slug: "mountlake-terrace-wa", name: "Mountlake Terrace", href: "/mountlake-terrace-wa/" },
  { slug: "mukilteo-wa", name: "Mukilteo", href: "/mukilteo-wa/" },
  { slug: "snohomish-wa", name: "Snohomish", href: "/snohomish-wa/" },
  { slug: "lake-stevens-wa", name: "Lake Stevens", href: "/lake-stevens-wa/" },
  { slug: "seattle-wa", name: "Seattle", href: "/seattle-wa/" },
  { slug: "marysville-wa", name: "Marysville", href: "/marysville-wa/" },
  { slug: "arlington-wa", name: "Arlington", href: "/arlington-wa/" },
  { slug: "monroe-wa", name: "Monroe", href: "/monroe-wa/" },
  { slug: "shoreline-wa", name: "Shoreline", href: "/shoreline-wa/" },
  { slug: "brier-wa", name: "Brier", href: "/brier-wa/" },
  { slug: "stanwood-wa", name: "Stanwood", href: "/stanwood-wa/" },
  { slug: "lake-forest-park-wa", name: "Lake Forest Park", href: "/lake-forest-park-wa/" },
  { slug: "duvall-wa", name: "Duvall", href: "/duvall-wa/" },
  { slug: "sultan-wa", name: "Sultan", href: "/sultan-wa/" },
  { slug: "granite-falls-wa", name: "Granite Falls", href: "/granite-falls-wa/" },
  { slug: "maltby-wa", name: "Maltby", href: "/maltby-wa/" },
] as const;

export const REVIEWS = [
  {
    name: "Karen Clack",
    date: "November 22, 2026",
    text: "Brent and Logan are a blessing. I cannot tell you how I was dreading the process of emptying my parents’ storage. They are kind, efficient and overall wonderland to work with. I would not hesitate to recommend them!! Thank you - more than I can tell you!! Karen",
  },
  {
    name: "Stephanie Augustinho",
    date: "November 21, 2026",
    text: "Ruff Removal did an exceptional job for me. They took my beaten up huge couch out of my apartment with corners like it was a warm knife going through butter. Ok, a saw had to make an appearance to cut that old thing in half but it was just out of my place! I feel it was a super fair price. They were consistently responsive on text, which I truly appreciate.",
  },
  {
    name: "Lee Ann Bricker",
    date: "November 5, 2026",
    text: "I highly recommend Brent for any junk removal that you may have. He was prompt, careful, considerate and personable. I appreciate him immensely & would book him again in a heart beat! Thanks Brent!",
  },
  {
    name: "Matt Langston",
    date: "November 9, 2026",
    text: "Very easy to work with Brent! He moved a washer and dryer for us and would definitely use them again.",
  },
  {
    name: "Yuchen Liu",
    date: "November 21, 2026",
    text: "They get work done very fast! Reasonable pricing",
  },
  {
    name: "George Yocum",
    date: "November 12, 2026",
    text: "These folks were very efficient. Clean up was quick and thorough and it was joy to converse with them too. They worked but it was fun for me.",
  },
] as const;

export const PRICING = [
  {
    name: "1/4 Load",
    price: "$325",
    image: "/images/pricing/chart1.png",
    blurb: "Perfect for a small pickup like:",
    items: ["Small furniture", "Yard debris", "Cardboard and trash", "Garage clutter"],
  },
  {
    name: "1/2 Load",
    price: "$500",
    image: "/images/pricing/chart2.png",
    blurb: "Great for medium cleanouts such as:",
    items: ["Mattress sets", "Apartment junk", "Multiple furniture pieces", "Remodel debris"],
  },
  {
    name: "3/4 Load",
    price: "$675",
    image: "/images/pricing/chart3.png",
    blurb: "Ideal for larger projects including:",
    items: ["Garage cleanouts", "Shed cleanups", "Estate cleanouts", "Bulk furniture removal"],
  },
  {
    name: "Full Load",
    price: "$800",
    image: "/images/pricing/chart4.png",
    blurb: "Best for major cleanups like:",
    items: ["Full property cleanouts", "Moving cleanups", "Renovation debris", "Hoarder cleanouts"],
  },
] as const;

export const SURCHARGES = [
  { item: "Fridge / Freezer / AC", note: "Freon removal", cost: "$75" },
  { item: "Tires", note: "Passenger vehicle", cost: "$25" },
  { item: "Paint", note: "Any kind", cost: "$5/gal" },
  { item: "Piano", note: "Weight", cost: "$300" },
  { item: "Mattress / Box Spring / Futon", note: "Per item", cost: "$50" },
  { item: "Hot tub removal", note: "Per seat", cost: "$100" },
] as const;
