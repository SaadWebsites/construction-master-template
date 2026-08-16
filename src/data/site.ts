// ============================================================================
// MASTER TEMPLATE — CENTRAL SITE CONFIGURATION
// ============================================================================
// This is the ONLY file you need to edit to customize the entire website.
// Replace all DEMO values below with your real business information.
// Every component reads from this file — nothing is hardcoded elsewhere.
// ============================================================================

// Helpers to build Unsplash image URLs (swap these for your own hosted images).
export function img(
  id: string,
  w = 1600,
  h = 1000,
  crop = "center",
): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80&crop=${crop}`;
}

// ---------------------------------------------------------------------------
// BUSINESS INFORMATION  (DEMO — replace with your own)
// ---------------------------------------------------------------------------
export const site = {
  // Brand
  businessName: "Northgate Build Co.", // DEMO
  shortName: "Northgate", // DEMO — used in logo wordmark
  tagline: "General Contracting & Construction", // DEMO
  description:
    "Northgate Build Co. is a full-service construction firm delivering commercial, residential, and industrial projects with precision craftsmanship and on-time delivery.", // DEMO
  logoMark: "NB", // DEMO — monogram shown in the logo block

  // One configurable accent color used across the whole site (CSS value).
  accentColor: "#D99A2B",

  // Contact
  phone: "(555) 012-3456", // DEMO
  phoneHref: "tel:+15550123456", // DEMO
  email: "hello@northgatebuild.example.com", // DEMO
  address: {
    street: "2200 Industrial Parkway", // DEMO
    city: "Springfield", // DEMO
    state: "IL", // DEMO
    zip: "62704", // DEMO
  },
  serviceAreas: [
    "Greater Springfield", // DEMO
    "Chatham", // DEMO
    "Rochester", // DEMO
    "Jacksonville", // DEMO
    "Taylorville", // DEMO
  ],

  // Proven track record (used in stats + why-choose-us)
  yearsExperience: 15,
  projectsCompleted: 150,
  completionRate: 98,
  licensedInsured: true,

  socialLinks: {
    facebook: "https://facebook.com", // DEMO
    instagram: "https://instagram.com", // DEMO
    linkedin: "https://linkedin.com", // DEMO
    youtube: "https://youtube.com", // DEMO
  },

  businessHours: [
    { days: "Monday – Friday", hours: "7:00 AM – 5:00 PM" },
    { days: "Saturday", hours: "8:00 AM – 12:00 PM" },
    { days: "Sunday", hours: "Closed" },
  ],

  // Primary navigation shown in the header and footer
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services/" },
    { label: "Projects", href: "/projects/" },
    { label: "About", href: "/about/" },
    { label: "Industries", href: "/industries/" },
    { label: "Contact", href: "/contact/" },
  ],
} as const;

// ---------------------------------------------------------------------------
// SERVICES  (DEMO — 6 services, each renders on the Services page)
// ---------------------------------------------------------------------------
export type Service = {
  slug: string;
  icon: string;
  title: string;
  short: string;
  description: string;
  included: string[];
  projectTypes: string[];
  image: string;
};

export const services: Service[] = [
  {
    slug: "general-contracting",
    icon: "hardhat",
    title: "General Contracting",
    short:
      "Single point of accountability for the entire build — budget, schedule, and quality managed by one team.",
    description:
      "We act as your general contractor end-to-end, coordinating every trade, permit, and inspection so you get one team, one schedule, and one budget. From preconstruction through closeout, our project managers keep communication clear and progress measurable.",
    included: [
      "Complete project management",
      "Subcontractor coordination & bidding",
      "Permitting, inspections & code compliance",
      "Budget tracking & schedule management",
      "Safety & site management",
      "Closeout, warranties & handover",
    ],
    projectTypes: [
      "Office & commercial builds",
      "Mixed-use developments",
      "Community facilities",
    ],
    image: img("1503387762-592deb58ef4e", 1600, 1000),
  },
  {
    slug: "commercial-construction",
    icon: "building",
    title: "Commercial Construction",
    short:
      "Ground-up commercial buildings delivered on schedule for owners, developers, and tenants.",
    description:
      "From office buildings and retail centers to medical facilities, we build commercial spaces that perform. Our commercial division pairs rigorous planning with experienced superintendents to keep fast-paced tenant and owner timelines on track.",
    included: [
      "Ground-up construction",
      "Tenant improvements & fit-outs",
      "Core & shell construction",
      "Structural steel & concrete",
      "MEP coordination",
      "LEED & sustainability support",
    ],
    projectTypes: [
      "Office buildings",
      "Retail centers",
      "Medical & dental offices",
    ],
    image: img("1486406146926-c627a92ad1ab", 1600, 1000),
  },
  {
    slug: "residential-construction",
    icon: "home",
    title: "Residential Construction",
    short:
      "Custom homes and residential builds crafted with the same precision as our commercial work.",
    description:
      "We build custom homes, additions, and residential communities with meticulous attention to detail. Our in-house teams and trusted trade partners deliver finished spaces that stand up to decades of daily life.",
    included: [
      "Custom home construction",
      "Home additions & ADUs",
      "Multi-family & townhome builds",
      "Interior finish & trim",
      "Outdoor living & site work",
      "Warranty-backed craftsmanship",
    ],
    projectTypes: [
      "Custom single-family homes",
      "Home additions",
      "Small multi-family projects",
    ],
    image: img("1568605114967-8130f3a36994", 1600, 1000),
  },
  {
    slug: "renovation-remodeling",
    icon: "refresh",
    title: "Renovation & Remodeling",
    short:
      "Transform existing spaces with structural upgrades, modern finishes, and better layouts.",
    description:
      "Whether it's a full gut renovation or a targeted remodel, we bring outdated buildings back to life. We handle structural changes, building system upgrades, and finish work — minimizing disruption to occupants along the way.",
    included: [
      "Full & partial gut renovations",
      "Structural modifications",
      "Kitchen & bath remodels",
      "Building system upgrades",
      "Historic building restoration",
      "Occupied-space construction",
    ],
    projectTypes: [
      "Office & retail renovations",
      "Restaurant & hospitality remodels",
      "Residential remodels",
    ],
    image: img("1504307651254-35680f356dfd", 1600, 1000),
  },
  {
    slug: "design-build",
    icon: "blueprint",
    title: "Design-Build",
    short:
      "Architecture and construction under one contract — faster, clearer, and more cost-effective.",
    description:
      "Our design-build teams pair architects and builders from day one, so your project is planned with constructability in mind. One contract means faster delivery, fewer change orders, and a single team accountable for the outcome.",
    included: [
      "In-house architectural design",
      "Value engineering",
      "Cost modeling & estimating",
      "Permit-ready drawings",
      "Seamless build phase",
      "Single point of accountability",
    ],
    projectTypes: [
      "New commercial construction",
      "Custom residential",
      "Building expansions",
    ],
    image: img("1541888946425-d81bb19240f5", 1600, 1000),
  },
  {
    slug: "concrete-structural",
    icon: "structure",
    title: "Concrete & Structural Work",
    short:
      "Foundations, structural framing, and concrete work engineered to last.",
    description:
      "Every building starts with structure that has to be right. Our crews pour foundations, slabs, and structural frames, and our engineers make sure every pour meets spec — on time and on budget.",
    included: [
      "Foundations & footings",
      "Slabs & flatwork",
      "Structural steel erection",
      "Post-tension systems",
      "Site concrete & paving",
      "Concrete repair & restoration",
    ],
    projectTypes: [
      "Commercial foundations",
      "Residential foundations",
      "Industrial slabs & structures",
    ],
    image: img("1504307651254-35680f356dfd", 1600, 1000),
  },
];

// ---------------------------------------------------------------------------
// PROJECTS  (DEMO — used for the home gallery, Projects page, and detail pages)
// ---------------------------------------------------------------------------
export type ProjectCategory = "Commercial" | "Residential" | "Renovation" | "Industrial";

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: ProjectCategory;
  image: string;
  shortDescription: string;
  description: string;
  size: string;
  duration: string;
  completionDate: string;
  challenge: string;
  approach: string;
  result: string;
  stats: { label: string; value: string }[];
  gallery: string[];
  // Same project at different stages. Demo uses one source photo with different
  // crops; the BeforeDuringAfter component adds a "before" treatment.
  before: string;
  during: string;
  after: string;
  testimonial?: { quote: string; author: string; role: string };
};

export const projects: Project[] = [
  {
    slug: "riverstone-office-tower",
    title: "Riverstone Office Tower",
    location: "Downtown Springfield, IL",
    category: "Commercial",
    image: img("1486406146926-c627a92ad1ab", 1600, 1000, "center"),
    shortDescription:
      "A 6-story class-A office tower delivered on a fast-track 14-month schedule.",
    description:
      "Riverstone Office Tower is a six-story, 68,000-square-foot class-A office building featuring a glass curtain wall, rooftop terrace, and a two-level below-grade parking structure. Built for a commercial developer on an occupied downtown block.",
    size: "68,000 sq ft",
    duration: "14 months",
    completionDate: "2025",
    challenge:
      "The site sat on a tight urban block with active traffic on three sides and an existing occupied building sharing the property line. The owner needed a 14-month delivery to lock in a signed anchor tenant.",
    approach:
      "We sequenced excavation and shoring to protect the neighboring structure, prefabricated the steel framing off-site, and coordinated night pours for the concrete decks. A dedicated logistics team managed deliveries in two-hour windows.",
    result:
      "The tower was completed 11 days ahead of schedule with zero lost-time incidents. The anchor tenant moved in on time, and the project finished 3% under the guaranteed maximum price.",
    stats: [
      { label: "Project Size", value: "68,000 SQ FT" },
      { label: "Timeline", value: "14 MONTHS" },
      { label: "Value", value: "$18.2M" },
    ],
    gallery: [
      img("1486406146926-c627a92ad1ab", 1600, 1000, "center"),
      img("1486406146926-c627a92ad1ab", 1600, 1000, "top"),
      img("1486406146926-c627a92ad1ab", 1600, 1000, "bottom"),
      img("1497366216548-37526070297c", 1600, 1000, "center"),
    ],
    before: img("1486406146926-c627a92ad1ab", 1600, 1000, "top"),
    during: img("1486406146926-c627a92ad1ab", 1600, 1000, "center"),
    after: img("1486406146926-c627a92ad1ab", 1600, 1000, "bottom"),
    testimonial: {
      quote:
        "Northgate delivered a complex urban build early and under budget. Their team was on-site daily and communicated like true partners.",
      author: "Dana Whitfield",
      role: "Principal, Whitfield Development",
    },
  },
  {
    slug: "ashford-medical-center",
    title: "Ashford Medical Center",
    location: "Ashford, IL",
    category: "Commercial",
    image: img("1519494026892-80bbd2d6fd0d", 1600, 1000, "center"),
    shortDescription:
      "A 40,000 sq ft outpatient medical facility with a full MEP overhaul.",
    description:
      "Ashford Medical Center consolidates three clinics into one modern 40,000-square-foot outpatient facility. The project required exacting healthcare standards, including coordinated MEP systems, infection-control partitions, and phased construction around live clinic operations.",
    size: "40,000 sq ft",
    duration: "11 months",
    completionDate: "2025",
    challenge:
      "The facility had to stay in service while we built. Every utility tie-in and partition placement had to be sequenced around patient care and strict healthcare code requirements.",
    approach:
      "We built in four phases, each separated by sealed infection-control walls. MEP systems were coordinated in a full BIM model to resolve clashes before they reached the field.",
    result:
      "All three clinics moved in together with zero interruption to patient care. The project passed every state inspection on the first attempt.",
    stats: [
      { label: "Project Size", value: "40,000 SQ FT" },
      { label: "Timeline", value: "11 MONTHS" },
      { label: "Value", value: "$9.4M" },
    ],
    gallery: [
      img("1519494026892-80bbd2d6fd0d", 1600, 1000, "center"),
      img("1519494026892-80bbd2d6fd0d", 1600, 1000, "top"),
      img("1497366216548-37526070297c", 1600, 1000, "center"),
      img("1519494026892-80bbd2d6fd0d", 1600, 1000, "bottom"),
    ],
    before: img("1519494026892-80bbd2d6fd0d", 1600, 1000, "top"),
    during: img("1519494026892-80bbd2d6fd0d", 1600, 1000, "center"),
    after: img("1519494026892-80bbd2d6fd0d", 1600, 1000, "bottom"),
    testimonial: {
      quote:
        "Building around live clinic operations is a nightmare for most contractors. Northgate made it seamless.",
      author: "Dr. Ellen Marsh",
      role: "Medical Director, Ashford Health Group",
    },
  },
  {
    slug: "maple-grove-residences",
    title: "Maple Grove Residences",
    location: "Maple Grove, IL",
    category: "Residential",
    image: img("1516156008625-3a9d6067fab5", 1600, 1000, "center"),
    shortDescription:
      "A 24-home residential community with modern craftsman design.",
    description:
      "Maple Grove Residences is a 24-home community featuring modern craftsman architecture, energy-efficient building envelopes, and shared greenspace. Every home was delivered with a 10-year structural warranty.",
    size: "24 homes / 96,000 sq ft",
    duration: "16 months",
    completionDate: "2024",
    challenge:
      "The developer needed consistent, repeatable quality across 24 homes while navigating a tight spring market window for the final phase.",
    approach:
      "We standardized assemblies across the community, prefabricated roof trusses and wall panels, and ran a rotating crew model so every trade repeated the same detail set home after home.",
    result:
      "All 24 homes were completed on schedule. The final phase sold out six weeks before closeout.",
    stats: [
      { label: "Homes Delivered", value: "24" },
      { label: "Timeline", value: "16 MONTHS" },
      { label: "Value", value: "$14.6M" },
    ],
    gallery: [
      img("1516156008625-3a9d6067fab5", 1600, 1000, "center"),
      img("1516156008625-3a9d6067fab5", 1600, 1000, "bottom"),
      img("1568605114967-8130f3a36994", 1600, 1000, "center"),
      img("1516156008625-3a9d6067fab5", 1600, 1000, "top"),
    ],
    before: img("1516156008625-3a9d6067fab5", 1600, 1000, "top"),
    during: img("1516156008625-3a9d6067fab5", 1600, 1000, "center"),
    after: img("1516156008625-3a9d6067fab5", 1600, 1000, "bottom"),
  },
  {
    slug: "crestwood-lofts-renovation",
    title: "The Crestwood Lofts",
    location: "Crestwood, IL",
    category: "Renovation",
    image: img("1522708323590-d24dbb6b0267", 1600, 1000, "center"),
    shortDescription:
      "Gut renovation of a 1930s warehouse into 32 market-rate lofts.",
    description:
      "A historic 1930s warehouse transformed into 32 light-filled residential lofts. The renovation preserved original timber and masonry while adding modern MEP systems, new windows, and a rooftop amenity deck.",
    size: "58,000 sq ft",
    duration: "18 months",
    completionDate: "2024",
    challenge:
      "Preservation requirements restricted exterior changes, while the owner wanted modern performance and 32 unique floor plans inside a century-old shell.",
    approach:
      "We documented and restored the original timber structure, threaded new mechanical systems through exposed runs, and worked with the historic commission to keep every approved exterior detail.",
    result:
      "All 32 lofts leased within five months. The project earned a regional preservation award.",
    stats: [
      { label: "Units", value: "32" },
      { label: "Timeline", value: "18 MONTHS" },
      { label: "Value", value: "$11.8M" },
    ],
    gallery: [
      img("1522708323590-d24dbb6b0267", 1600, 1000, "center"),
      img("1522708323590-d24dbb6b0267", 1600, 1000, "top"),
      img("1522708323590-d24dbb6b0267", 1600, 1000, "bottom"),
    ],
    before: img("1522708323590-d24dbb6b0267", 1600, 1000, "top"),
    during: img("1522708323590-d24dbb6b0267", 1600, 1000, "center"),
    after: img("1522708323590-d24dbb6b0267", 1600, 1000, "bottom"),
    testimonial: {
      quote:
        "They saved a building no one else wanted to touch and turned it into the best-selling project in the neighborhood.",
      author: "Tom Alvarez",
      role: "Managing Partner, Crestwood Partners",
    },
  },
  {
    slug: "harborline-warehouse",
    title: "Harborline Logistics Center",
    location: "Harborline, IL",
    category: "Industrial",
    image: img("1553413077-190dd305871c", 1600, 1000, "center"),
    shortDescription:
      "A 120,000 sq ft distribution warehouse with 40-ft clear height.",
    description:
      "Harborline Logistics Center is a 120,000-square-foot distribution warehouse featuring 40-foot clear heights, 24 dock doors, and a 20,000-square-foot climate-controlled section. Built on a reclaimed brownfield site.",
    size: "120,000 sq ft",
    duration: "9 months",
    completionDate: "2025",
    challenge:
      "The brownfield site required environmental remediation and deep foundations over soft soils — all while the tenant's lease clock was already running.",
    approach:
      "We sequenced soil stabilization ahead of slab pours, drove deep foundations in parallel with structural steel, and prefabricated the insulated panel system to compress the enclosure phase.",
    result:
      "The facility was delivered in nine months and the tenant began racking installation two weeks after handover.",
    stats: [
      { label: "Project Size", value: "120K SQ FT" },
      { label: "Timeline", value: "9 MONTHS" },
      { label: "Value", value: "$21.3M" },
    ],
    gallery: [
      img("1553413077-190dd305871c", 1600, 1000, "center"),
      img("1553413077-190dd305871c", 1600, 1000, "top"),
      img("1553413077-190dd305871c", 1600, 1000, "bottom"),
    ],
    before: img("1553413077-190dd305871c", 1600, 1000, "top"),
    during: img("1553413077-190dd305871c", 1600, 1000, "center"),
    after: img("1553413077-190dd305871c", 1600, 1000, "bottom"),
  },
  {
    slug: "vantage-point-brewery",
    title: "Vantage Point Brewery",
    location: "Old Mill District, IL",
    category: "Renovation",
    image: img("1531058020387-3be344556be6", 1600, 1000, "center"),
    shortDescription:
      "Adaptive reuse of a mill building into a 300-seat brewery and taproom.",
    description:
      "Vantage Point Brewery transformed a vacant 1920s mill into a 300-seat taproom, production floor, and outdoor beer garden. The renovation celebrates the original structure while meeting full commercial kitchen and occupancy codes.",
    size: "22,000 sq ft",
    duration: "8 months",
    completionDate: "2024",
    challenge:
      "Adaptive reuse meant reconditioning a century-old structure while threading in commercial kitchen ventilation, new plumbing, and a code-compliant occupancy path — all on an aggressive opening date.",
    approach:
      "We opened the space in phases so the production floor could start brewing while taproom finishes continued, and we reused salvaged timber and millwork throughout the bar.",
    result:
      "The brewery opened on the planned date and was named best new taproom in the region within six months.",
    stats: [
      { label: "Seats", value: "300" },
      { label: "Timeline", value: "8 MONTHS" },
      { label: "Value", value: "$6.2M" },
    ],
    gallery: [
      img("1531058020387-3be344556be6", 1600, 1000, "center"),
      img("1531058020387-3be344556be6", 1600, 1000, "top"),
      img("1531058020387-3be344556be6", 1600, 1000, "bottom"),
    ],
    before: img("1531058020387-3be344556be6", 1600, 1000, "top"),
    during: img("1531058020387-3be344556be6", 1600, 1000, "center"),
    after: img("1531058020387-3be344556be6", 1600, 1000, "bottom"),
    testimonial: {
      quote:
        "They hit our opening date to the day and the space is exactly the brand we imagined.",
      author: "Priya Nair",
      role: "Owner, Vantage Point Brewing",
    },
  },
  {
    slug: "summit-retail-plaza",
    title: "Summit Retail Plaza",
    location: "Summit, IL",
    category: "Commercial",
    image: img("1441986300917-64674bd600d8", 1600, 1000, "center"),
    shortDescription:
      "A 60,000 sq ft retail center built shell-to-tenant on a fast schedule.",
    description:
      "Summit Retail Plaza is a 60,000-square-foot retail center across three buildings, delivered shell-to-tenant for a national grocer and local retailers. Shared site infrastructure and coordinated tenant improvement packages kept the opening date fixed.",
    size: "60,000 sq ft",
    duration: "10 months",
    completionDate: "2023",
    challenge:
      "The anchor tenant's grand opening was locked before construction began, compressing every milestone into a fixed 10-month window.",
    approach:
      "We negotiated parallel building permits for the three structures, phased the site work around tenant dock deliveries, and built a shared change-order board so every stakeholder saw impacts in real time.",
    result:
      "The plaza opened on time at full occupancy. All 11 tenants took possession on schedule.",
    stats: [
      { label: "Project Size", value: "60K SQ FT" },
      { label: "Timeline", value: "10 MONTHS" },
      { label: "Value", value: "$12.7M" },
    ],
    gallery: [
      img("1441986300917-64674bd600d8", 1600, 1000, "center"),
      img("1441986300917-64674bd600d8", 1600, 1000, "top"),
      img("1441986300917-64674bd600d8", 1600, 1000, "bottom"),
    ],
    before: img("1441986300917-64674bd600d8", 1600, 1000, "top"),
    during: img("1441986300917-64674bd600d8", 1600, 1000, "center"),
    after: img("1441986300917-64674bd600d8", 1600, 1000, "bottom"),
  },
  {
    slug: "willow-creek-residence",
    title: "Willow Creek Residence",
    location: "Willow Creek, IL",
    category: "Residential",
    image: img("1600585154340-be6161a56a0c", 1600, 1000, "center"),
    shortDescription:
      "A 5,200 sq ft custom home designed and built in-house.",
    description:
      "A 5,200-square-foot custom lakefront home delivered through our design-build program. The home features a great room with a 20-foot ceiling, floor-to-ceiling glass, and a deep overhang system designed for passive solar performance.",
    size: "5,200 sq ft",
    duration: "13 months",
    completionDate: "2024",
    challenge:
      "The lakefront lot had strict setback and elevation restrictions, and the owner wanted the glass walls to maximize views without compromising energy performance.",
    approach:
      "Our design-build team modeled the envelope early, then engineered the structural glass wall system and a high-performance enclosure before a single permit was pulled.",
    result:
      "The home was delivered on schedule and performs 40% above code on energy use — and the owners have hosted three magazine features.",
    stats: [
      { label: "Project Size", value: "5,200 SQ FT" },
      { label: "Timeline", value: "13 MONTHS" },
      { label: "Value", value: "$2.4M" },
    ],
    gallery: [
      img("1600585154340-be6161a56a0c", 1600, 1000, "center"),
      img("1600585154340-be6161a56a0c", 1600, 1000, "top"),
      img("1600585154340-be6161a56a0c", 1600, 1000, "bottom"),
    ],
    before: img("1600585154340-be6161a56a0c", 1600, 1000, "top"),
    during: img("1600585154340-be6161a56a0c", 1600, 1000, "center"),
    after: img("1600585154340-be6161a56a0c", 1600, 1000, "bottom"),
  },
];

export const featuredProject = projects[0];

export const projectCategories: Array<ProjectCategory | "All"> = [
  "All",
  "Commercial",
  "Residential",
  "Renovation",
  "Industrial",
];

// ---------------------------------------------------------------------------
// INDUSTRIES  (DEMO — rendered on the Industries page and home section)
// ---------------------------------------------------------------------------
export type Industry = {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
  services: string[];
  projectSlugs: string[];
};

export const industries: Industry[] = [
  {
    slug: "commercial",
    title: "Commercial",
    short:
      "Office buildings, retail centers, and tenant spaces built for performance.",
    description:
      "We build commercial spaces that move business forward — from ground-up office buildings to high-velocity tenant improvements. Our teams are structured for fast timelines, occupied-site coordination, and quality that shows up in every detail.",
    image: img("1486406146926-c627a92ad1ab", 1600, 1000, "center"),
    services: ["General Contracting", "Commercial Construction", "Design-Build"],
    projectSlugs: ["riverstone-office-tower", "summit-retail-plaza"],
  },
  {
    slug: "residential",
    title: "Residential",
    short:
      "Custom homes and residential communities with craftsmanship that lasts.",
    description:
      "From custom lakefront homes to entire communities, our residential division delivers the same construction discipline we bring to commercial work — with the finish-level care a home deserves.",
    image: img("1568605114967-8130f3a36994", 1600, 1000, "center"),
    services: ["Residential Construction", "Renovation & Remodeling", "Design-Build"],
    projectSlugs: ["maple-grove-residences", "willow-creek-residence"],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    short:
      "Medical facilities built to exacting code — often around live operations.",
    description:
      "Healthcare construction demands precision: infection-control sequencing, strict code compliance, and coordination that never disrupts patient care. Our team has delivered clinics, outpatient centers, and medical offices with zero downtime.",
    image: img("1519494026892-80bbd2d6fd0d", 1600, 1000, "center"),
    services: ["General Contracting", "Commercial Construction"],
    projectSlugs: ["ashford-medical-center"],
  },
  {
    slug: "retail",
    title: "Retail",
    short:
      "Storefronts and retail centers that open on the date that matters.",
    description:
      "Retail is a clock-driven business. We build stores, restaurants, and multi-tenant centers on schedules that protect grand openings — coordinating landlords, tenants, and vendors through one accountable team.",
    image: img("1441986300917-64674bd600d8", 1600, 1000, "center"),
    services: ["Commercial Construction", "Renovation & Remodeling", "General Contracting"],
    projectSlugs: ["summit-retail-plaza"],
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    short:
      "Restaurants, taprooms, and hospitality spaces people remember.",
    description:
      "Hospitality projects live or die on atmosphere and opening dates. We transform existing buildings and build new ones that turn first impressions into loyal customers — and we protect the launch date like a hard deadline.",
    image: img("1531058020387-3be344556be6", 1600, 1000, "center"),
    services: ["Renovation & Remodeling", "Design-Build", "Commercial Construction"],
    projectSlugs: ["vantage-point-brewery"],
  },
  {
    slug: "industrial",
    title: "Industrial",
    short:
      "Warehouses, logistics centers, and structural work that perform under load.",
    description:
      "Industrial facilities demand engineered structure, fast enclosures, and concrete that's flat and durable. We build distribution centers, warehouses, and heavy structural work that stand up to continuous operations.",
    image: img("1553413077-190dd305871c", 1600, 1000, "center"),
    services: ["Industrial Construction", "Concrete & Structural Work", "General Contracting"],
    projectSlugs: ["harborline-warehouse"],
  },
];

// ---------------------------------------------------------------------------
// TESTIMONIALS  (DEMO — replace with real client feedback)
// ---------------------------------------------------------------------------
export type Testimonial = {
  name: string;
  company: string;
  location: string;
  rating: number;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Dana Whitfield",
    company: "Whitfield Development",
    location: "Springfield, IL",
    rating: 5,
    quote:
      "Northgate delivered a complex urban build early and under budget. Their team was on-site daily and communicated like true partners.",
  },
  {
    name: "Dr. Ellen Marsh",
    company: "Ashford Health Group",
    location: "Ashford, IL",
    rating: 5,
    quote:
      "Building around live clinic operations is a nightmare for most contractors. Northgate made it seamless — not one day of patient disruption.",
  },
  {
    name: "Tom Alvarez",
    company: "Crestwood Partners",
    location: "Crestwood, IL",
    rating: 5,
    quote:
      "They saved a building no one else wanted to touch and turned it into the best-selling project in the neighborhood.",
  },
  {
    name: "Priya Nair",
    company: "Vantage Point Brewing",
    location: "Old Mill District, IL",
    rating: 5,
    quote:
      "They hit our opening date to the day, and the space is exactly the brand we imagined. The craftsmanship is obvious to every guest.",
  },
  {
    name: "Marcus Bell",
    company: "Bell Automotive Group",
    location: "Summit, IL",
    rating: 4,
    quote:
      "Clear schedules, clean job sites, and they kept the store open through the entire renovation. We'd hire them again without hesitation.",
  },
];

// ---------------------------------------------------------------------------
// TEAM  (DEMO — replace with real team members)
// ---------------------------------------------------------------------------
export type TeamMember = {
  name: string;
  position: string;
  bio: string;
  photo: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Sarah Mitchell",
    position: "Founder & Principal",
    bio: "Founded Northgate in 2010 after 12 years running large commercial projects. Sarah still walks every active job site.",
    photo: img("1573496359142-b8d87734a5a2", 800, 1000, "center"),
  },
  {
    name: "David Chen",
    position: "VP of Construction",
    bio: "David leads field operations and safety across all projects, with 20 years of commercial and industrial experience.",
    photo: img("1507003211169-0a1dd7228f2d", 800, 1000, "center"),
  },
  {
    name: "Marcus Reid",
    position: "Director of Projects",
    bio: "Marcus owns the master schedule on every build and is the person clients call first — he answers.",
    photo: img("1500648767791-00dcc994a43e", 800, 1000, "center"),
  },
  {
    name: "Elena Novak",
    position: "Lead Architect",
    bio: "Elena runs our in-house design-build studio, translating client goals into buildable, beautiful structures.",
    photo: img("1580489944761-15a19d654956", 800, 1000, "center"),
  },
];

// ---------------------------------------------------------------------------
// CERTIFICATIONS & TRUST  (DEMO PLACEHOLDERS — do not claim real credentials)
// ---------------------------------------------------------------------------
export const certifications: string[] = [
  "State General Contractor License — #DEMO-0001",
  "OSHA Certified Safety Program — DEMO",
  "EPA Lead-Safe Certified Firm — DEMO",
  "AGC Member — DEMO",
  "Best of Construction Award 2024 — DEMO",
];

// ---------------------------------------------------------------------------
// QUOTE FORM OPTIONS  (edit these to match how you sell)
// ---------------------------------------------------------------------------
export const quoteOptions = {
  projectTypes: [
    "New Construction",
    "Renovation",
    "Remodeling",
    "Commercial",
    "Residential",
    "Other",
  ],
  projectSizes: [
    "Under 1,000 sq ft",
    "1,000–5,000 sq ft",
    "5,000–10,000 sq ft",
    "10,000+ sq ft",
  ],
  budgets: [
    "Under $50K",
    "$50K – $100K",
    "$100K – $250K",
    "$250K – $500K",
    "$500K+",
  ],
  timelines: ["ASAP", "1–3 months", "3–6 months", "6–12 months", "Flexible"],
};

export const contactProjectTypes = [
  "General Contracting",
  "Commercial Construction",
  "Residential Construction",
  "Renovation & Remodeling",
  "Design-Build",
  "Concrete & Structural Work",
  "Other",
];
