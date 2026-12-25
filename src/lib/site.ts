export const SITE = {
  name: "Ruff Removal Co.",
  legalName: "Ruff Removal Co.",
  tagline: "We Haul the Ruff Stuff",
  url: "https://ruffremovalco.com",
  phoneDisplay: "(425) 522-3063",
  phonePlain: "425-522-3063",
  phoneTel: "+14255223063",
  phoneSms: "+14255223063",
  email: "ruffremovalco@gmail.com",
  hours: "Open 24 hours, 7 days a week",
  city: "Bothell",
  region: "WA",
  area: "Snohomish and King counties",
  owner: "Brent Rodgers",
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
    image: "/videos/demolition-timelapse-poster.jpg",
    video: "/videos/demolition-timelapse.mp4",
    alt: "Shed demolition and debris hauling",
    summary:
      "Light demolition services for sheds, decks, fences, and more, plus full debris removal. We handle the teardown and clean up so you don’t have to hire multiple contractors.",
  },
  {
    slug: "construction-debris-removal",
    title: "Construction Debris Removal",
    href: "/construction-debris-removal/",
    image: "/images/gallery/construction-job.jpg",
    video: "/videos/construction-timelapse.mp4",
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
      "We donate usable items to Habitat for Humanity and Value Village in Lynnwood, Goodwill in Everett and Lynnwood, and Helping Hands in Bothell, and recycle whenever possible to keep junk out of the landfill.",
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
  { slug: "bothell-junk-removal", name: "Bothell", href: "/bothell-junk-removal/", county: "King & Snohomish", zips: ["98011", "98012", "98021"] },
  { slug: "lynnwood-wa", name: "Lynnwood", href: "/lynnwood-wa/", county: "Snohomish", zips: ["98036", "98037", "98087"] },
  { slug: "woodinville-wa", name: "Woodinville", href: "/woodinville-wa/", county: "King", zips: ["98072", "98077"] },
  { slug: "mill-creek-wa", name: "Mill Creek", href: "/mill-creek-wa/", county: "Snohomish", zips: ["98012", "98082"] },
  { slug: "redmond-wa", name: "Redmond", href: "/redmond-wa/", county: "King", zips: ["98052", "98053"] },
  { slug: "bellevue-wa", name: "Bellevue", href: "/bellevue-wa/", county: "King", zips: ["98004", "98005", "98006", "98007", "98008"] },
  { slug: "everett-wa", name: "Everett", href: "/everett-wa/", county: "Snohomish", zips: ["98201", "98203", "98204", "98208"] },
  { slug: "kirkland-wa", name: "Kirkland", href: "/kirkland-wa/", county: "King", zips: ["98033", "98034"] },
  { slug: "kenmore-wa", name: "Kenmore", href: "/kenmore-wa/", county: "King", zips: ["98028"] },
  { slug: "edmonds-wa", name: "Edmonds", href: "/edmonds-wa/", county: "Snohomish", zips: ["98020", "98026"] },
  { slug: "mountlake-terrace-wa", name: "Mountlake Terrace", href: "/mountlake-terrace-wa/", county: "Snohomish", zips: ["98043"] },
  { slug: "mukilteo-wa", name: "Mukilteo", href: "/mukilteo-wa/", county: "Snohomish", zips: ["98275"] },
  { slug: "snohomish-wa", name: "Snohomish", href: "/snohomish-wa/", county: "Snohomish", zips: ["98290", "98296"] },
  { slug: "lake-stevens-wa", name: "Lake Stevens", href: "/lake-stevens-wa/", county: "Snohomish", zips: ["98258"] },
  { slug: "seattle-wa", name: "Seattle", href: "/seattle-wa/", county: "King", zips: ["98103", "98105", "98107", "98115", "98117", "98125", "98133", "98155", "98177"] },
  { slug: "marysville-wa", name: "Marysville", href: "/marysville-wa/", county: "Snohomish", zips: ["98270", "98271"] },
  { slug: "arlington-wa", name: "Arlington", href: "/arlington-wa/", county: "Snohomish", zips: ["98223"] },
  { slug: "monroe-wa", name: "Monroe", href: "/monroe-wa/", county: "Snohomish", zips: ["98272"] },
  { slug: "shoreline-wa", name: "Shoreline", href: "/shoreline-wa/", county: "King", zips: ["98133", "98155", "98177"] },
  { slug: "brier-wa", name: "Brier", href: "/brier-wa/", county: "Snohomish", zips: ["98036"] },
  { slug: "stanwood-wa", name: "Stanwood", href: "/stanwood-wa/", county: "Snohomish", zips: ["98292"] },
  { slug: "lake-forest-park-wa", name: "Lake Forest Park", href: "/lake-forest-park-wa/", county: "King", zips: ["98155"] },
  { slug: "duvall-wa", name: "Duvall", href: "/duvall-wa/", county: "King", zips: ["98019"] },
  { slug: "sultan-wa", name: "Sultan", href: "/sultan-wa/", county: "Snohomish", zips: ["98294"] },
  { slug: "granite-falls-wa", name: "Granite Falls", href: "/granite-falls-wa/", county: "Snohomish", zips: ["98252"] },
  { slug: "maltby-wa", name: "Maltby", href: "/maltby-wa/", county: "Snohomish", zips: ["98019"] },
] as const;

// Smaller cities and towns plus well-known neighborhoods and communities.
// They don't have their own pages yet, so each links to the nearest city page.
export const MORE_AREAS = [
  // Remaining Snohomish County cities and towns
  { name: "Darrington", kind: "Town", county: "Snohomish", zips: ["98241"], href: "/arlington-wa/" },
  { name: "Gold Bar", kind: "City", county: "Snohomish", zips: ["98251"], href: "/sultan-wa/" },
  { name: "Index", kind: "Town", county: "Snohomish", zips: ["98256"], href: "/sultan-wa/" },
  { name: "Woodway", kind: "Town", county: "Snohomish", zips: ["98020"], href: "/edmonds-wa/" },
  // Neighborhoods and communities
  { name: "Martha Lake", kind: "Neighborhood", county: "Snohomish", zips: ["98012", "98087"], href: "/lynnwood-wa/" },
  { name: "Silver Firs", kind: "Neighborhood", county: "Snohomish", zips: ["98012", "98208"], href: "/mill-creek-wa/" },
  { name: "Mill Creek East", kind: "Neighborhood", county: "Snohomish", zips: ["98012"], href: "/mill-creek-wa/" },
  { name: "Canyon Park", kind: "Neighborhood", county: "Snohomish", zips: ["98021"], href: "/bothell-junk-removal/" },
  { name: "North Creek", kind: "Neighborhood", county: "Snohomish", zips: ["98012"], href: "/bothell-junk-removal/" },
  { name: "Alderwood Manor", kind: "Neighborhood", county: "Snohomish", zips: ["98036"], href: "/lynnwood-wa/" },
  { name: "Lake Stickney", kind: "Neighborhood", county: "Snohomish", zips: ["98087"], href: "/lynnwood-wa/" },
  { name: "North Lynnwood", kind: "Neighborhood", county: "Snohomish", zips: ["98037"], href: "/lynnwood-wa/" },
  { name: "Meadowdale", kind: "Neighborhood", county: "Snohomish", zips: ["98026"], href: "/edmonds-wa/" },
  { name: "Esperance", kind: "Neighborhood", county: "Snohomish", zips: ["98026"], href: "/edmonds-wa/" },
  { name: "Picnic Point", kind: "Neighborhood", county: "Snohomish", zips: ["98275", "98087"], href: "/mukilteo-wa/" },
  { name: "Clearview", kind: "Neighborhood", county: "Snohomish", zips: ["98296"], href: "/snohomish-wa/" },
  { name: "Cathcart", kind: "Neighborhood", county: "Snohomish", zips: ["98296"], href: "/snohomish-wa/" },
  { name: "Three Lakes", kind: "Neighborhood", county: "Snohomish", zips: ["98290"], href: "/snohomish-wa/" },
  { name: "Machias", kind: "Neighborhood", county: "Snohomish", zips: ["98290"], href: "/snohomish-wa/" },
  { name: "Frontier Village", kind: "Neighborhood", county: "Snohomish", zips: ["98258"], href: "/lake-stevens-wa/" },
  { name: "Lake Cassidy", kind: "Neighborhood", county: "Snohomish", zips: ["98258"], href: "/lake-stevens-wa/" },
  { name: "Getchell", kind: "Neighborhood", county: "Snohomish", zips: ["98270"], href: "/marysville-wa/" },
  { name: "Smokey Point", kind: "Neighborhood", county: "Snohomish", zips: ["98223"], href: "/arlington-wa/" },
  { name: "Silvana", kind: "Neighborhood", county: "Snohomish", zips: ["98287"], href: "/stanwood-wa/" },
] as const;

export const REVIEWS = [
  {
    name: "Heather Lane",
    date: "August 2026",
    text: "After a couple months of backyard renovations, I reached out to ask Ruff Removal to come take away all of the debris and random items we’ve accumulated. Their response was quick! The price was great, he showed up on time and was respectful of my property. I was so happy to not have to deal with all of the junk myself. He definitely went the extra mile. Make the call! You won’t regret it.",
    highlights: ["Their response was quick!", "The price was great", "He definitely went the extra mile."],
  },
  {
    name: "Kelly Qi",
    date: "August 2026",
    text: "Brent and team are amazing! Super quick and efficient. Moved all our stuff to storage and demo’d everything in 2.5 hours. Very careful in removing nails too to avoid damaging the walls. They are the best would definitely work with again!",
    highlights: ["Super quick and efficient.", "demo’d everything in 2.5 hours", "Very careful"],
  },
  {
    name: "Tony Rhodes",
    date: "December 2026",
    text: "Amazing! Responded within minutes of submitting a request for bids. Was promptly on time. Made quick work on loading all our junk. And best of all was really fairly priced! Also really personable and talkative which is always nice. Will be a returning customer.",
    highlights: ["Responded within minutes", "really fairly priced!"],
  },
  {
    name: "KAFA",
    date: "October 2026",
    text: "Absolutely the best in the game! We’ve used Brent and his team countless times, and they never disappoint. They’ve even managed to make same-day jobs happen for us when we were in a pinch! Always reliable, professional, and willing to go above and beyond. Will always be our first call. Couldn’t recommend them enough!",
    highlights: ["Absolutely the best in the game!", "same-day jobs"],
  },
  {
    name: "Jane Schermer",
    date: "November 2026",
    text: "Brent was prompt, efficient and overall super helpful with a large storage room cleanout for our HOA common area. He accommodated a tricky parking/hauling situation in our parking garage and pricing was competitive and fair. Thank you!!",
    highlights: ["prompt, efficient", "pricing was competitive and fair"],
  },
  {
    name: "Remy Shriver",
    date: "September 2026",
    text: "Brent was fantastic to work with. He gave me an accurate estimate over the phone and came out quickly to remove a shed off of my property. I would highly recommend this company!",
    highlights: ["accurate estimate over the phone", "came out quickly"],
  },
] as const;

export const LOAD_SIZES = [
  {
    id: "quarter",
    name: "Quarter Load",
    short: "1/4",
    fill: 0.25,
    min: 300,
    max: 300,
    price: "$300",
    time: "About 30 minutes on site",
    blurb: "A few bulky pieces, a small garage pile, or a tight apartment pickup.",
    items: ["Small furniture", "Yard debris", "Cardboard and trash", "Garage clutter"],
    image: "/images/pricing/chart1.png",
  },
  {
    id: "half",
    name: "Half Load",
    short: "1/2",
    fill: 0.5,
    min: 500,
    max: 500,
    price: "$500",
    time: "About 45–75 minutes on site",
    blurb: "A mattress set plus furniture, or a medium remodel pile.",
    items: ["Mattress sets", "Apartment junk", "Multiple furniture pieces", "Remodel debris"],
    image: "/images/pricing/chart2.png",
  },
  {
    id: "three-quarter",
    name: "Three-Quarter Load",
    short: "3/4",
    fill: 0.75,
    min: 675,
    max: 675,
    price: "$675",
    time: "About 1.5 hours on site",
    blurb: "A packed garage, shed cleanout, or several rooms of furniture.",
    items: ["Garage cleanouts", "Shed cleanups", "Estate cleanouts", "Bulk furniture removal"],
    image: "/images/pricing/chart3.png",
  },
  {
    id: "full",
    name: "Full Load",
    short: "Full",
    fill: 1,
    min: 825,
    max: 825,
    price: "$825",
    time: "About 2 hours on site",
    blurb: "A full 12-ft dump bed for major cleanouts and renovation debris.",
    items: ["Full property cleanouts", "Moving cleanups", "Renovation debris", "Hoarder cleanouts"],
    image: "/images/pricing/chart4.png",
  },
] as const;

export const PRICING = LOAD_SIZES;

export const MINIMUM_PRICE = 125;

// The dump bed is 12 ft x 8 ft x 4 ft.
export const TRUCK_CUBIC_FEET = 12 * 8 * 4;

type EstimatorOption = { id: string; label: string; cuft: number; fee?: number };
export type EstimatorItem = {
  id: string;
  label: string;
  icon: string;
  /** Room one item takes in the bed, in cubic feet (heavy material counts double for weight). */
  cuft: number;
  /** Per-item charge added on top of the load price. */
  fee: number;
  /** Ask which kind it is, e.g. sleeper sofa vs sectional. */
  options?: EstimatorOption[];
  /** Ask whether stairs are involved in getting it out. */
  askStairs?: boolean;
};

export const ESTIMATOR_ITEMS: EstimatorItem[] = [
  {
    id: "couch",
    label: "Couch",
    icon: "🛋️",
    cuft: 50,
    fee: 0,
    askStairs: true,
    options: [
      { id: "standard", label: "Regular couch (3-seat)", cuft: 50 },
      { id: "loveseat", label: "Loveseat", cuft: 35 },
      { id: "sleeper", label: "Couch with a pull-out bed", cuft: 55 },
      { id: "sectional", label: "Sectional", cuft: 85 },
    ],
  },
  { id: "chair", label: "Chair / recliner", icon: "🪑", cuft: 20, fee: 0, askStairs: true },
  {
    id: "mattress",
    label: "Mattress / box spring",
    icon: "🛏️",
    cuft: 25,
    fee: 50,
    askStairs: true,
    options: [
      { id: "twin", label: "Twin / full", cuft: 18 },
      { id: "queen", label: "Queen", cuft: 25 },
      { id: "king", label: "King", cuft: 32 },
    ],
  },
  { id: "dresser", label: "Dresser / table", icon: "🗄️", cuft: 25, fee: 0, askStairs: true },
  { id: "fridge", label: "Fridge / freezer", icon: "🧊", cuft: 30, fee: 0, askStairs: true },
  { id: "washer", label: "Washer / dryer", icon: "🧺", cuft: 18, fee: 0, askStairs: true },
  { id: "tv", label: "TV / electronics", icon: "📺", cuft: 8, fee: 0 },
  { id: "bags", label: "Bag of stuff", icon: "🛍️", cuft: 4, fee: 0 },
  { id: "boxes", label: "Box", icon: "📦", cuft: 3, fee: 0 },
  { id: "tire", label: "Tire", icon: "🛞", cuft: 5, fee: 10 },
  { id: "yard", label: "Yard debris pile", icon: "🌿", cuft: 40, fee: 0 },
  { id: "concrete", label: "Concrete / dirt (wheelbarrow)", icon: "🧱", cuft: 12, fee: 0 },
  { id: "piano", label: "Piano", icon: "🎹", cuft: 40, fee: 300, askStairs: true },
  { id: "hottub", label: "Hot tub (4-seat)", icon: "♨️", cuft: 130, fee: 400 },
  { id: "deck", label: "Old shed or deck", icon: "🏚️", cuft: 190, fee: 0 },
  { id: "trampoline", label: "Trampoline", icon: "🤸", cuft: 60, fee: 0 },
];

export const ADDONS = [
  {
    id: "hottub",
    label: "Hot Tub Demolition",
    note: "Cut-down and haul-away",
    min: 200,
    max: 400,
  },
] as const;

export const SURCHARGES = [
  { item: "Tires", note: "Per tire", cost: "$10" },
  { item: "Paint", note: "Per gallon, by container size", cost: "$3/gal" },
  { item: "Piano", note: "Weight", cost: "$300" },
  { item: "Mattress / Box Spring / Futon", note: "Per item", cost: "$50" },
  { item: "Hot tub removal", note: "Per seat", cost: "$100" },
  { item: "Oil, gas, Freon & other hazardous items", note: "We let you know up front", cost: "Ask us" },
] as const;

export const HAUL_CATEGORIES = [
  "Furniture",
  "Appliances",
  "Yard & Construction Debris",
  "Hot Tubs & Pianos",
  "Cleanouts",
  "What We Can't Take",
] as const;

export const HAUL_ITEMS = [
  { name: "Couch / sofa", category: "Furniture", take: true, aliases: ["couch", "sofa", "loveseat"], note: "We lift, load, and haul it. Tight corners are fine." },
  { name: "Mattress and box spring", category: "Furniture", take: true, aliases: ["mattress", "box spring", "futon"], note: "Mattress fees may apply. See pricing." },
  { name: "Dresser, bed frame, table", category: "Furniture", take: true, aliases: ["dresser", "bed", "table"], note: "Bedroom and dining furniture is everyday work for us." },
  { name: "Office furniture", category: "Furniture", take: true, aliases: ["desk", "chair", "cubicle"], note: "Desks, chairs, cubicles, and filing cabinets." },
  { name: "Refrigerator", category: "Appliances", take: true, aliases: ["fridge", "freezer", "refrigerator"], note: "Please disconnect it first. No extra charge for appliances." },
  { name: "Washer and dryer", category: "Appliances", take: true, aliases: ["washer", "dryer", "laundry"], note: "We haul laundry pairs from homes and rentals." },
  { name: "Oven, stove, dishwasher", category: "Appliances", take: true, aliases: ["oven", "stove", "dishwasher", "range"], note: "Please disconnect gas or water before we arrive." },
  { name: "TV and electronics", category: "Appliances", take: true, aliases: ["tv", "television", "electronics"], note: "We recycle TVs and electronics safely." },
  { name: "Tires", category: "Appliances", take: true, aliases: ["tire", "tires"], note: "$10 per tire." },
  { name: "Paint", category: "Cleanouts", take: true, aliases: ["paint", "paint cans", "latex", "stain"], note: "Yes, we take paint. $3 per gallon, based on the container size." },
  { name: "Yard debris and branches", category: "Yard & Construction Debris", take: true, aliases: ["yard", "branches", "brush"], note: "Yard waste may need a separate trip from household junk." },
  { name: "Drywall, wood, flooring", category: "Yard & Construction Debris", take: true, aliases: ["drywall", "wood", "flooring"], note: "Construction debris is welcome. Heavy loads can cost more." },
  { name: "Concrete, dirt, rock", category: "Yard & Construction Debris", take: true, aliases: ["concrete", "dirt", "rock"], note: "We can haul it. Dense material adds dump cost." },
  { name: "Roofing and tile", category: "Yard & Construction Debris", take: true, aliases: ["roof", "tile", "shingles"], note: "Renovation debris from homes and job sites." },
  { name: "Shed or deck debris", category: "Yard & Construction Debris", take: true, aliases: ["shed", "deck", "fence"], note: "We tear down and haul sheds, decks, and fences." },
  { name: "Hot tub", category: "Hot Tubs & Pianos", take: true, aliases: ["hot tub", "hottub", "spa"], note: "Please drain most of the water. Demo and haul available." },
  { name: "Piano", category: "Hot Tubs & Pianos", take: true, aliases: ["piano"], note: "Pianos have a weight surcharge. Call for a free estimate." },
  { name: "Trampoline", category: "Hot Tubs & Pianos", take: true, aliases: ["trampoline"], note: "We take down and haul trampolines and other bulky backyard items." },
  { name: "Garage cleanout", category: "Cleanouts", take: true, aliases: ["garage"], note: "From a few boxes to a packed two-car garage." },
  { name: "Estate or attic cleanout", category: "Cleanouts", take: true, aliases: ["estate", "attic", "basement"], note: "We work patiently and leave the space swept." },
  { name: "Storage unit", category: "Cleanouts", take: true, aliases: ["storage"], note: "We empty units and haul what you no longer need." },
  { name: "Foreclosure or eviction", category: "Cleanouts", take: true, aliases: ["eviction", "foreclosure"], note: "Property managers and owners call us for turnovers." },
  { name: "Hazardous chemicals", category: "What We Can't Take", take: false, aliases: ["chemicals", "hazardous"], note: "Paint is the exception, at $3 per gallon of container size. Other chemicals need a hazardous waste facility." },
  { name: "Dead animals", category: "What We Can't Take", take: false, aliases: ["animal"], note: "We cannot haul animal remains. Call us and we will point you to the right help." },
  { name: "Feces or biohazard waste", category: "What We Can't Take", take: false, aliases: ["feces", "biohazard"], note: "This needs a specialty cleanup crew. We can still help with the rest of the junk." },
  { name: "Asbestos", category: "What We Can't Take", take: false, aliases: ["asbestos"], note: "Asbestos requires licensed abatement. We can haul after it is cleared." },
  { name: "Fuel, oil, propane tanks", category: "Yard & Construction Debris", take: true, aliases: ["fuel", "oil", "propane", "gas", "gasoline"], note: "Extra charge applies, and we will tell you up front." },
] as const;

export const HOME_FAQS = [
  {
    q: "How much does junk removal cost?",
    a: "Pricing is based on how much space your items take up in our 12-ft dump truck, plus weight, material, and labor. Use the load calculator for a ballpark range. The exact free quote happens on-site before any work begins.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes. Call, text, send photos, or book online. The in-person quote is the most accurate, and there is no obligation.",
  },
  {
    q: "Do I need to move the junk outside?",
    a: "No. We do the lifting and hauling. If items are already organized and easy to reach, that can lower the quote.",
  },
  {
    q: "Do you recycle or donate items?",
    a: "Whenever possible we donate and recycle. Donation and recycling pickups still cover labor, transportation, fuel, and hauling time, so there is not a discount for donating items.",
  },
  {
    q: "What items can’t you take?",
    a: "We cannot take hazardous materials such as dead animals and feces. If you are unsure, call or text and we will help you sort it out.",
  },
  {
    q: "What forms of payment do you accept?",
    a: "We accept all major credit and debit cards via Stripe, plus tap to pay, Venmo and Zelle. We can also send an invoice.",
  },
  {
    q: "Do you offer a military or first responder discount?",
    a: "Yes. Military and first responders get 10% off. Mention it when you call or book.",
  },
  {
    q: "Are you open nights and weekends?",
    a: "Yes. Ruff Removal Co. is open 24 hours, 7 days a week. The owner answers the phone.",
  },
] as const;

// Neighboring city pages to link from each city page (slugs from CITIES).
export const NEARBY_CITIES: Record<string, string[]> = {
  "bothell-junk-removal": ["kenmore-wa", "woodinville-wa", "mill-creek-wa", "lynnwood-wa", "kirkland-wa", "brier-wa"],
  "lynnwood-wa": ["edmonds-wa", "mountlake-terrace-wa", "brier-wa", "mill-creek-wa", "bothell-junk-removal", "mukilteo-wa"],
  "woodinville-wa": ["bothell-junk-removal", "kirkland-wa", "redmond-wa", "maltby-wa", "duvall-wa", "kenmore-wa"],
  "mill-creek-wa": ["bothell-junk-removal", "everett-wa", "lynnwood-wa", "snohomish-wa", "maltby-wa", "mukilteo-wa"],
  "redmond-wa": ["kirkland-wa", "bellevue-wa", "woodinville-wa", "duvall-wa", "bothell-junk-removal", "kenmore-wa"],
  "bellevue-wa": ["kirkland-wa", "redmond-wa", "seattle-wa", "bothell-junk-removal", "kenmore-wa", "woodinville-wa"],
  "everett-wa": ["mukilteo-wa", "mill-creek-wa", "marysville-wa", "lake-stevens-wa", "snohomish-wa", "lynnwood-wa"],
  "kirkland-wa": ["bellevue-wa", "redmond-wa", "kenmore-wa", "bothell-junk-removal", "woodinville-wa", "lake-forest-park-wa"],
  "kenmore-wa": ["bothell-junk-removal", "lake-forest-park-wa", "kirkland-wa", "shoreline-wa", "woodinville-wa", "brier-wa"],
  "edmonds-wa": ["lynnwood-wa", "mountlake-terrace-wa", "shoreline-wa", "mukilteo-wa", "brier-wa", "lake-forest-park-wa"],
  "mountlake-terrace-wa": ["lynnwood-wa", "edmonds-wa", "brier-wa", "shoreline-wa", "lake-forest-park-wa", "bothell-junk-removal"],
  "mukilteo-wa": ["everett-wa", "edmonds-wa", "lynnwood-wa", "mill-creek-wa", "marysville-wa", "mountlake-terrace-wa"],
  "snohomish-wa": ["lake-stevens-wa", "monroe-wa", "mill-creek-wa", "everett-wa", "maltby-wa", "granite-falls-wa"],
  "lake-stevens-wa": ["snohomish-wa", "marysville-wa", "everett-wa", "granite-falls-wa", "arlington-wa", "monroe-wa"],
  "seattle-wa": ["shoreline-wa", "lake-forest-park-wa", "bellevue-wa", "kenmore-wa", "kirkland-wa", "edmonds-wa"],
  "marysville-wa": ["arlington-wa", "lake-stevens-wa", "everett-wa", "stanwood-wa", "mukilteo-wa", "granite-falls-wa"],
  "arlington-wa": ["marysville-wa", "stanwood-wa", "granite-falls-wa", "lake-stevens-wa", "everett-wa", "snohomish-wa"],
  "monroe-wa": ["snohomish-wa", "sultan-wa", "duvall-wa", "maltby-wa", "lake-stevens-wa", "woodinville-wa"],
  "shoreline-wa": ["lake-forest-park-wa", "seattle-wa", "edmonds-wa", "mountlake-terrace-wa", "kenmore-wa", "brier-wa"],
  "brier-wa": ["mountlake-terrace-wa", "lynnwood-wa", "bothell-junk-removal", "edmonds-wa", "kenmore-wa", "lake-forest-park-wa"],
  "stanwood-wa": ["arlington-wa", "marysville-wa", "lake-stevens-wa", "everett-wa", "granite-falls-wa", "snohomish-wa"],
  "lake-forest-park-wa": ["kenmore-wa", "shoreline-wa", "seattle-wa", "brier-wa", "mountlake-terrace-wa", "bothell-junk-removal"],
  "duvall-wa": ["woodinville-wa", "redmond-wa", "monroe-wa", "maltby-wa", "snohomish-wa", "kirkland-wa"],
  "sultan-wa": ["monroe-wa", "snohomish-wa", "granite-falls-wa", "lake-stevens-wa", "duvall-wa", "maltby-wa"],
  "granite-falls-wa": ["lake-stevens-wa", "arlington-wa", "snohomish-wa", "marysville-wa", "sultan-wa", "everett-wa"],
  "maltby-wa": ["woodinville-wa", "bothell-junk-removal", "mill-creek-wa", "snohomish-wa", "monroe-wa", "duvall-wa"],
};

// Gallery albums, one per service. Add new job photos to the matching album.
export const GALLERY_ALBUMS = [
  {
    id: "property-cleanouts",
    title: "Property Cleanouts",
    href: "/property-cleanouts/",
    images: [
      { src: "/images/gallery/property-before.webp", alt: "Before a property cleanout" },
      { src: "/images/gallery/property-after.webp", alt: "After a property cleanout" },
      { src: "/images/before-after/06.webp", alt: "Before and after property cleanout" },
      { src: "/images/services/property-cleanouts.webp", alt: "Property cleanout in progress" },
    ],
  },
  {
    id: "shed-removals",
    title: "Shed Removals",
    href: "/shed-and-deck-removal/",
    images: [
      { src: "/images/before-after/07.webp", alt: "Before and after shed removal" },
      { src: "/images/gallery/shed.webp", alt: "Shed removal" },
    ],
  },
  {
    id: "demo-hauling",
    title: "Demo & Hauling",
    href: "/demolition-hauling/",
    images: [
      { src: "/images/gallery/demo.webp", alt: "Demolition and hauling" },
      { src: "/images/services/demolition.webp", alt: "Demo and haul, shed demolition" },
    ],
  },
  {
    id: "construction-debris",
    title: "Construction Debris",
    href: "/construction-debris-removal/",
    images: [
      { src: "/images/gallery/construction-job.jpg", alt: "Ruff crew loading framing lumber and OSB from a new build into the truck" },
      { src: "/images/services/construction.webp", alt: "Construction debris removal" },
    ],
  },
  {
    id: "yard-debris",
    title: "Yard Debris Cleanups",
    href: "/outdoor-yard-cleanup/",
    images: [
      { src: "/images/gallery/yard.webp", alt: "Yard debris cleanup" },
      { src: "/images/services/yard.webp", alt: "Outdoor and yard cleanup" },
    ],
  },
  {
    id: "more-before-after",
    title: "Storage Units & More",
    href: "",
    images: [
      { src: "/images/gallery/storage-before.webp", alt: "Before storage unit removal" },
      { src: "/images/gallery/storage-after.webp", alt: "After storage unit removal" },
      { src: "/images/before-after/01.webp", alt: "Before and after storage unit cleanout" },
      { src: "/images/before-after/02.webp", alt: "Before and after junk removal" },
      { src: "/images/before-after/03.webp", alt: "Before and after junk removal" },
      { src: "/images/before-after/04.webp", alt: "Before and after junk removal" },
      { src: "/images/before-after/05.webp", alt: "Before and after junk removal" },
      { src: "/images/gallery/job-1.jpg", alt: "Ruff Removal Co. job photo" },
      { src: "/images/gallery/resell-trailer.jpeg", alt: "A full trailer of resell items" },
    ],
  },
];
