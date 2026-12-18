export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  description: string;
  extendedDescription: string;
  deliverables: string[];
  image: string;
  alt: string;
}

export type ProjectCategory =
  | "All"
  | "Residential"
  | "Living Spaces"
  | "Bedrooms"
  | "Kitchens"
  | "Commercial"
  | "Contemporary Architecture";

export interface ProjectStudy {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  typology: string;
  locationLabel: string;
  studyNote: string;
  description: string;
  materials: string[];
  spatialHighlights: string[];
  image: string;
  alt: string;
  aspectClass: string;
}

export interface PhilosophyPrinciple {
  number: string;
  title: string;
  description: string;
  iconName: "compass" | "layers" | "sparkles";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

/**
 * Central media registry.
 * Replace any image path here with official DOMUS ARCHITECTS photography
 * placed inside /public/images/ to update the entire site cleanly.
 */
export const mediaAssets = {
  heroLiving: "/images/hero-living.jpg",
  studioAbout: "/images/studio-about.jpg",
  serviceResidential: "/images/service-residential.jpg",
  serviceCommercial: "/images/service-commercial.jpg",
  serviceArchitecture: "/images/service-architecture.jpg",
  serviceSpacePlanning: "/images/service-space-planning.jpg",
  serviceTurnkey: "/images/service-turnkey.jpg",
  serviceRenovation: "/images/service-renovation.jpg",
  projectDining: "/images/project-dining.jpg",
  editorialBreak: "/images/service-architecture.jpg",
} as const;

export const servicesData: ServiceItem[] = [
  {
    number: "01",
    slug: "residential-interiors",
    title: "Residential Interiors",
    description:
      "Beautiful, personalized homes designed around lifestyle, comfort and contemporary aesthetics.",
    extendedDescription:
      "We compose serene, deeply personal residences where natural stone, bespoke timber joinery, and calibrated daylight come together to support effortless everyday living.",
    deliverables: [
      "Whole-home interior architecture",
      "Bespoke furniture & millwork detailing",
      "Material, fabric & lighting curation",
    ],
    image: mediaAssets.serviceResidential,
    alt: "Contemporary luxury residential living lounge with travertine fireplace and linen seating",
  },
  {
    number: "02",
    slug: "commercial-interiors",
    title: "Commercial Interiors",
    description:
      "Sophisticated workplaces and commercial spaces designed to enhance functionality and brand identity.",
    extendedDescription:
      "From executive suites to flagship retail and hospitality environments, we translate brand ethos into disciplined spatial sequences that inspire focus and quiet authority.",
    deliverables: [
      "Executive offices & reception lounges",
      "Boutique hospitality & retail environments",
      "Acoustic, lighting & circulation strategy",
    ],
    image: mediaAssets.serviceCommercial,
    alt: "Minimalist luxury commercial reception lounge with travertine counter and fluted oak paneling",
  },
  {
    number: "03",
    slug: "architectural-design",
    title: "Architectural Design",
    description:
      "Thoughtful architectural concepts combining spatial planning, aesthetics and practical design.",
    extendedDescription:
      "Architecture rooted in proportion, orientation, and material honesty—balancing sculptural built form with climate-responsive daylighting and indoor-outdoor continuity.",
    deliverables: [
      "Architectural concept & massing studies",
      "Facade composition & material articulation",
      "Site-responsive courtyard & landscape integration",
    ],
    image: mediaAssets.serviceArchitecture,
    alt: "Contemporary cantilevered travertine and concrete residence exterior at twilight",
  },
  {
    number: "04",
    slug: "space-planning",
    title: "Space Planning",
    description:
      "Intelligent space utilization, functional layouts and optimized spatial experiences.",
    extendedDescription:
      "Every square foot is choreographed with intention—maximizing natural flow, visual sightlines, storage integration, and proportional calm across residences and studios.",
    deliverables: [
      "Zoning & circulation optimization",
      "Furniture & millwork layout planning",
      "Daylight & sightline calibration",
    ],
    image: mediaAssets.serviceSpacePlanning,
    alt: "Open-plan interior architecture showing dining area, sculptural oak staircase, and living room",
  },
  {
    number: "05",
    slug: "turnkey-interior-solutions",
    title: "Turnkey Interior Solutions",
    description:
      "Comprehensive interior design and execution coordination from concept to completion.",
    extendedDescription:
      "A single integrated team overseeing drawings, material procurement, site execution, and final styling so architectural intent is preserved in every joint and finish.",
    deliverables: [
      "Working drawings & BOQ coordination",
      "Vendor, artisan & site supervision",
      "Quality assurance & final handover",
    ],
    image: mediaAssets.serviceTurnkey,
    alt: "Contemporary bespoke modular kitchen with honed marble island and minimal cabinetry",
  },
  {
    number: "06",
    slug: "renovation-and-remodeling",
    title: "Renovation & Remodeling",
    description:
      "Transform existing spaces through considered design, modern materials and refined detailing.",
    extendedDescription:
      "We reimagine existing structures and residences by stripping away visual clutter, reconfiguring spatial flow, and introducing enduring architectural finishes.",
    deliverables: [
      "Structural & spatial reconfiguration",
      "Surface, lighting & millwork upgrades",
      "Phased execution coordination",
    ],
    image: mediaAssets.serviceRenovation,
    alt: "Renovated minimalist bedroom suite with soft daylight, upholstered headboard, and warm oak",
  },
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "Residential",
  "Living Spaces",
  "Bedrooms",
  "Kitchens",
  "Commercial",
  "Contemporary Architecture",
];

/**
 * Curated architectural concept & demonstration studies.
 * Clearly labeled as illustrative design directions rather than claimed client commissions.
 */
export const projectStudies: ProjectStudy[] = [
  {
    id: "study-01",
    slug: "travertine-pavilion-living",
    title: "The Travertine Pavilion",
    category: "Living Spaces",
    typology: "Concept Study — Living Volume",
    locationLabel: "Conceptual Direction",
    studyNote:
      "Demonstration architectural concept study illustrating DOMUS ARCHITECTS' material language.",
    description:
      "An expansive living room anchored by full-height honed travertine cladding, coffered white oak ceilings, and floor-to-ceiling blackened steel glazing that invites soft garden daylight across serene neutral textures.",
    materials: ["Honed Travertine", "European White Oak", "Ivory Boucle", "Blackened Steel"],
    spatialHighlights: [
      "Double-aspect garden glazing for continuous natural cross-light",
      "Monolithic travertine plinth coffee table anchoring the seating court",
      "Concealed linear cove illumination within timber ceiling coffers",
    ],
    image: mediaAssets.heroLiving,
    alt: "Minimalist luxury living room with travertine stone walls, boucle seating, and oak ceiling",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "study-02",
    slug: "hearth-and-limestone-residence",
    title: "Hearth & Limestone Salon",
    category: "Residential",
    typology: "Concept Study — Residential Lounge",
    locationLabel: "Conceptual Direction",
    studyNote:
      "Demonstration architectural concept study illustrating DOMUS ARCHITECTS' residential sensibility.",
    description:
      "A quiet, symmetrical drawing room structured around a sculptural travertine hearth, wide-plank oak floors, and tailored oatmeal linen armchairs softened by full-height sheer drapery.",
    materials: ["Limewash Plaster", "Veined Travertine", "Wide-Plank Oak", "Raw Linen"],
    spatialHighlights: [
      "Floor-to-ceiling monolithic fireplace volume as architectural anchor",
      "Low-slung bespoke oak library joinery preserving wall calm",
      "Layered acoustic textiles for intimate residential stillness",
    ],
    image: mediaAssets.serviceResidential,
    alt: "Quiet luxury residential salon with veined travertine fireplace and linen armchairs",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "study-03",
    slug: "courtyard-cantilever-house",
    title: "Courtyard Cantilever Villa",
    category: "Contemporary Architecture",
    typology: "Concept Study — Exterior Architecture",
    locationLabel: "Conceptual Direction",
    studyNote:
      "Demonstration architectural concept study illustrating DOMUS ARCHITECTS' exterior massing approach.",
    description:
      "Cantilevered stone volumes and board-formed concrete planes hover above a calm reflecting water court, framing warm interior spaces through recessed charcoal-framed glazing.",
    materials: ["Board-Formed Concrete", "Cut Travertine", "Architectural Glass", "Basalt"],
    spatialHighlights: [
      "Deep cantilevered overhangs providing passive solar shading",
      "Shallow courtyard water court cooling incoming breezes",
      "Seamless threshold between interior living volume and terrace",
    ],
    image: mediaAssets.serviceArchitecture,
    alt: "Contemporary cantilevered concrete and travertine residence overlooking a reflecting pool",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "study-04",
    slug: "sunlit-oak-dining-atelier",
    title: "Sunlit Timber Dining",
    category: "Residential",
    typology: "Concept Study — Dining Space",
    locationLabel: "Conceptual Direction",
    studyNote:
      "Demonstration architectural concept study illustrating DOMUS ARCHITECTS' dining room styling.",
    description:
      "An intimate dining study celebrating natural morning light, tactile timber grain, and uncluttered proportion where furniture silhouettes remain light and grounded.",
    materials: ["Solid Timber", "Warm Plaster", "Matte Ceramic", "Natural Light"],
    spatialHighlights: [
      "Curated wall composition paired with warm grazing daylight",
      "Circular dining geometry encouraging unhurried conversation",
      "Restrained palette prioritizing texture over ornament",
    ],
    image: mediaAssets.projectDining,
    alt: "Sunlit minimalist dining area with round wooden table and warm neutral walls",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "study-05",
    slug: "quartzite-culinary-studio",
    title: "Quartzite Culinary Island",
    category: "Kitchens",
    typology: "Concept Study — Modular Kitchen",
    locationLabel: "Conceptual Direction",
    studyNote:
      "Demonstration architectural concept study illustrating DOMUS ARCHITECTS' kitchen detailing.",
    description:
      "A crisp architectural kitchen pairing a monolithic veined stone dining island with tall flush cabinetry, concealed appliances, and clean geometric ceiling lighting.",
    materials: ["Veined Stone Slab", "Matte Taupe Lacquer", "Textured Plaster", "Brushed Steel"],
    spatialHighlights: [
      "Integrated tall appliance bank keeping prep counters uncluttered",
      "Extended stone island transitioning effortlessly into casual dining",
      "Pocket sliding partition enabling open or enclosed culinary modes",
    ],
    image: mediaAssets.serviceTurnkey,
    alt: "Contemporary modular kitchen with veined marble island and handleless taupe cabinetry",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "study-06",
    slug: "monolith-executive-gallery",
    title: "Monolith Reception Lounge",
    category: "Commercial",
    typology: "Concept Study — Commercial Interior",
    locationLabel: "Conceptual Direction",
    studyNote:
      "Demonstration architectural concept study illustrating DOMUS ARCHITECTS' commercial interiors.",
    description:
      "An architectural reception and client lounge uniting a monolithic travertine desk, vertical fluted oak wall cladding, and indirect ceiling coves for calm hospitality.",
    materials: ["Fluted White Oak", "Honed Travertine", "Brushed Bronze", "Woven Wool"],
    spatialHighlights: [
      "Precision bronze shadow-gap reveals across stone and timber panels",
      "Grouped sculptural lounge seating supporting private consultations",
      "Warm indirect perimeter cove lighting eliminating harsh glare",
    ],
    image: mediaAssets.serviceCommercial,
    alt: "Luxury commercial interior reception with travertine desk and fluted oak wall paneling",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "study-07",
    slug: "linen-sanctuary-suite",
    title: "Linen Sanctuary Suite",
    category: "Bedrooms",
    typology: "Concept Study — Bedroom Suite",
    locationLabel: "Conceptual Direction",
    studyNote:
      "Demonstration architectural concept study illustrating DOMUS ARCHITECTS' serene bedroom environments.",
    description:
      "A restorative bedroom composition pairing tailored upholstered paneling, soft layered drapery, and warm timber bedside tables designed for quiet evening decompression.",
    materials: ["Tailored Upholstery", "Warm Oak", "Layered Linen", "Textured Wallcovering"],
    spatialHighlights: [
      "Full-height drapery framing natural daylight and acoustic softness",
      "Warm bedside ambient illumination with minimal visual hardware",
      "Calm neutral palette calibrated for restful sleep",
    ],
    image: mediaAssets.serviceRenovation,
    alt: "Serene contemporary bedroom suite with tailored headboard, warm oak nightstand, and linen drapery",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "study-08",
    slug: "double-height-stair-atrium",
    title: "Atrium & Oak Stair Volume",
    category: "Living Spaces",
    typology: "Concept Study — Spatial Flow",
    locationLabel: "Conceptual Direction",
    studyNote:
      "Demonstration architectural concept study illustrating DOMUS ARCHITECTS' spatial planning.",
    description:
      "An open-plan residence organized around a sculptural oak and blackened steel stair linking a sunlit travertine dining room to a double-height garden living pavilion.",
    materials: ["Solid Oak Treads", "Charcoal Steel", "Limewash Walls", "Travertine Flooring"],
    spatialHighlights: [
      "Open-riser stair geometry preserving uninterrupted sightlines",
      "Continuous stone floor unifying dining and living zones",
      "Double-height glazing flooding the central axis with daylight",
    ],
    image: mediaAssets.serviceSpacePlanning,
    alt: "Open-plan interior featuring travertine dining, sculptural oak staircase, and double-height living room",
    aspectClass: "aspect-[4/3]",
  },
];

export const philosophyPrinciples: PhilosophyPrinciple[] = [
  {
    number: "01",
    title: "Intentional Design",
    description: "Every detail has a purpose.",
    iconName: "compass",
  },
  {
    number: "02",
    title: "Material Harmony",
    description: "Natural textures and thoughtful material combinations.",
    iconName: "layers",
  },
  {
    number: "03",
    title: "Timeless Aesthetics",
    description: "Design that remains beautiful beyond trends.",
    iconName: "sparkles",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understanding your vision, requirements and lifestyle.",
  },
  {
    number: "02",
    title: "Concept",
    description: "Developing creative concepts, layouts and material directions.",
  },
  {
    number: "03",
    title: "Design Development",
    description: "Refining the details, finishes and design specifications.",
  },
  {
    number: "04",
    title: "Execution",
    description: "Coordinating the realization of the approved design.",
  },
];
