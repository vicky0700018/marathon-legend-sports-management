// Frontend-only content store: defaults + localStorage. No backend by design.
import { useSyncExternalStore } from "react";

export type Service = {
  id: string;
  title: string;
  short: string;
  description: string;
  image: string;
  features: string[];
  benefits: string[];
};
export type Facility = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  highlights: string[];
};
export type EventItem = {
  id: string;
  title: string;
  type: string;
  date: string;
  location: string;
  description: string;
  image: string;
};
export type GalleryItem = { id: string; title: string; category: string; image: string };
export type EnquiryStatus = "New" | "In Progress" | "Closed";
export type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
};
export type Activity = { id: string; text: string; at: string };
export type PageKey = "home" | "about" | "services" | "facilities" | "events" | "contact";
export type Seo = { title: string; description: string };

export type SiteData = {
  settings: {
    logoLine1: string;
    logoLine2: string;
    logoImage: string;
    heroImage: string;
    heroHeadline: string;
    heroText: string;
    introHeading: string;
    introText: string;
    whyHeading: string;
    ctaHeadline: string;
    ctaText: string;
    footerText: string;
    seo: Record<PageKey, Seo>;
  };
  about: {
    overview: string;
    story: string;
    vision: string;
    mission: string;
    philosophy: string;
    values: string[];
    activities: string[];
  };
  company: {
    name: string;
    llpin: string;
    status: string;
    incorporation: string;
    registrar: string;
    office: string;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    whatsapp: string;
    instagram: string;
    facebook: string;
    linkedin: string;
    youtube: string;
  };
  services: Service[];
  facilities: Facility[];
  events: EventItem[];
  gallery: GalleryItem[];
  galleryCategories: string[];
  enquiries: Enquiry[];
  activities: Activity[];
  admin: { name: string; email: string; password: string };
};

export const EVENT_TYPES = ["Sports Event", "Tournament", "Recreational Activity"];
export const ENQUIRY_STATUSES: EnquiryStatus[] = ["New", "In Progress", "Closed"];

export const IMAGE_LIBRARY: { label: string; src: string }[] = [
  { label: "Marathon start", src: "/images/hero.jpg" },
  { label: "Sprinter on track", src: "/images/sports-management.jpg" },
  { label: "Event crew setup", src: "/images/event-management.jpg" },
  { label: "Indoor arena", src: "/images/facility-operations.jpg" },
  { label: "Football match", src: "/images/tournament.jpg" },
  { label: "Group cycling", src: "/images/recreation.jpg" },
  { label: "Youth coaching", src: "/images/programs.jpg" },
  { label: "Stadium at dusk", src: "/images/stadium.jpg" },
  { label: "Training centre", src: "/images/training.jpg" },
  { label: "Competition pool", src: "/images/aquatics.jpg" },
  { label: "Sports complex aerial", src: "/images/courts-aerial.jpg" },
  { label: "Finish line", src: "/images/finish-line.jpg" },
  { label: "Floodlit turf", src: "/images/turf-night.jpg" },
  { label: "Team huddle", src: "/images/team-huddle.jpg" },
  { label: "Badminton smash", src: "/images/badminton.jpg" },
  { label: "Family fun run", src: "/images/fun-run.jpg" },
  { label: "Running track", src: "/images/track-infra.jpg" },
  { label: "Outdoor fitness", src: "/images/yoga-outdoor.jpg" },
];

const NAME = "MARATHON LEGEND 369 MANAGEMENT LLP";

export const DEFAULTS: SiteData = {
  settings: {
    logoLine1: "MARATHON LEGEND 369",
    logoLine2: "MANAGEMENT LLP",
    logoImage: "",
    heroImage: "/images/hero.jpg",
    heroHeadline: "POWERING SPORTS. CREATING LEGENDS.",
    heroText:
      "Building exceptional sporting experiences through professional sports management, facility operations, events, and recreation.",
    introHeading: "A sports management company built around the experience of sport.",
    introText:
      "MARATHON LEGEND 369 MANAGEMENT LLP is a Pune-based limited liability partnership engaged in sports activities and sports management, the operation of sports facilities, sports events, competitions and tournaments, and amusement and recreation activities. We approach every assignment with structured planning, clear responsibilities and close attention to the people who play, compete and watch.",
    whyHeading: "What we bring to every engagement",
    ctaHeadline: "LET'S BUILD THE NEXT BIG SPORTING EXPERIENCE.",
    ctaText:
      "Tell us about your event, facility or programme and we will get back to you to discuss how we can help.",
    footerText:
      "A Pune-based LLP engaged in sports management, sports facility operations, sports events and tournaments, and recreation activities.",
    seo: {
      home: {
        title: "Marathon Legend 369 Management LLP | Sports Management, Pune",
        description:
          "Marathon Legend 369 Management LLP — sports management, sports facility operations, events, tournaments and recreation, based in Bavdhan, Pune.",
      },
      about: {
        title: "About Us | Marathon Legend 369 Management LLP",
        description:
          "Company overview, vision, mission, values and corporate information of Marathon Legend 369 Management LLP (LLPIN ADB-3962), Pune.",
      },
      services: {
        title: "Our Services | Marathon Legend 369 Management LLP",
        description:
          "Sports management, event management, facility operations, tournament management, recreation and sports programmes.",
      },
      facilities: {
        title: "Sports & Facilities | Marathon Legend 369 Management LLP",
        description:
          "Sports facilities, stadium and ground management, training environments, recreational facilities and sporting infrastructure.",
      },
      events: {
        title: "Events & Gallery | Marathon Legend 369 Management LLP",
        description:
          "Sample sports events, tournaments and recreational activities with a filterable photo gallery.",
      },
      contact: {
        title: "Contact Us | Marathon Legend 369 Management LLP",
        description:
          "Send an enquiry to Marathon Legend 369 Management LLP. Registered office in Bavdhan, Pune, Maharashtra 411021.",
      },
    },
  },
  about: {
    overview:
      "MARATHON LEGEND 369 MANAGEMENT LLP is a limited liability partnership registered with the Registrar of Companies, Pune. Our business covers sports activities and sports management, the operation and management of sports facilities, sports event management, competitions and tournaments, and amusement and recreation activities.",
    story:
      "The firm was incorporated on 17 August 2026 with a simple idea: sport deserves the same professional management as any other serious undertaking. We are a young company, and we say so openly. What we offer is a structured, accountable way of working on sporting events, facilities and recreational programmes from our base in Bavdhan, Pune.",
    vision:
      "To be a trusted name in sports management, known for well-run facilities, well-organised events and sporting experiences people want to return to.",
    mission:
      "To plan, operate and deliver sports activities, facilities, tournaments and recreational programmes with professionalism, safety and care for every participant.",
    philosophy:
      "Good sport looks effortless because of the work behind it. We believe in planning before the whistle, clear roles on the day, and honest review afterwards. Athletes, participants and spectators come first; schedules, surfaces, equipment and people are managed around them.",
    values: [
      "Professionalism: Clear commitments, documented plans and accountable delivery.",
      "Integrity: Honest communication with participants, partners and venues.",
      "Passion for Sport: Respect for the game and for everyone who takes part in it.",
      "Safety First: Participant wellbeing guides how we plan and operate.",
      "Teamwork: Coordinated effort across organisers, officials and venue staff.",
      "Continuous Improvement: Every event and season is reviewed and refined.",
    ],
    activities: [
      "Sports activities and sports management",
      "Operation and management of sports facilities",
      "Amusement and recreation activities",
      "Sports event management",
      "Sports competitions and tournaments",
      "Recreational programs and sporting experiences",
    ],
  },
  company: {
    name: NAME,
    llpin: "ADB-3962",
    status: "Active",
    incorporation: "17 August 2026",
    registrar: "Registrar of Companies, Pune (RoC-Pune)",
    office: "Bavdhan, Pune, Maharashtra – 411021",
  },
  contact: {
    phone: "",
    email: "",
    address:
      "Flat No. A-302, Wing A, Odela, Sr. No. 52/53P, Near LMD Chowk, Bavdhan, Haveli, Pune, Maharashtra – 411021, India.",
    whatsapp: "",
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
  },
  services: [
    {
      id: "sports-management",
      title: "Sports Management",
      short: "Structured management of sports activities, teams and sporting initiatives.",
      description:
        "We manage sports activities end to end: scheduling, coordination, logistics and administration, so that athletes and organisers can concentrate on the sport itself.",
      image: "/images/sports-management.jpg",
      features: [
        "Activity planning and scheduling",
        "Coordination of coaches, officials and staff",
        "Logistics and equipment management",
        "Reporting and administration",
      ],
      benefits: [
        "One accountable point of contact",
        "Less administrative load on athletes and organisers",
        "Consistent, documented processes",
      ],
    },
    {
      id: "sports-event-management",
      title: "Sports Event Management",
      short: "Planning and on-ground execution of sporting events of different sizes.",
      description:
        "From route and venue planning to race-day operations, we organise sports events with detailed run sheets, trained crews and clear communication with participants.",
      image: "/images/event-management.jpg",
      features: [
        "Concept, format and schedule design",
        "Venue, route and permissions coordination",
        "Registration and participant communication",
        "On-ground operations and crew management",
      ],
      benefits: [
        "A smoother experience for participants",
        "Clear timelines and responsibilities",
        "Fewer surprises on event day",
      ],
    },
    {
      id: "sports-facility-operations",
      title: "Sports Facility Operations",
      short: "Day-to-day operation and upkeep of sports facilities.",
      description:
        "We operate sports facilities with a focus on availability, cleanliness and safety, covering bookings, staffing, maintenance routines and user experience.",
      image: "/images/facility-operations.jpg",
      features: [
        "Booking and slot management",
        "Staffing and front-desk operations",
        "Maintenance and housekeeping routines",
        "Safety checks and usage policies",
      ],
      benefits: [
        "Facilities that are ready when players arrive",
        "Better use of available hours",
        "Longer life for surfaces and equipment",
      ],
    },
    {
      id: "tournament-management",
      title: "Tournament Management",
      short: "Organisation of sports competitions and tournaments from fixtures to finals.",
      description:
        "We organise competitions and tournaments including formats, fixtures, officials, scoring and presentation, so that teams experience fair and well-run competition.",
      image: "/images/tournament.jpg",
      features: [
        "Format and fixture planning",
        "Team registration and communication",
        "Match officials and scoring coordination",
        "Ceremony and presentation planning",
      ],
      benefits: [
        "Fair, transparent competition",
        "Fixtures that run to time",
        "A memorable occasion for teams and supporters",
      ],
    },
    {
      id: "recreational-activities",
      title: "Recreational Activities",
      short: "Amusement and recreation activities for groups, families and communities.",
      description:
        "Not every sporting experience is a competition. We plan recreational activities that bring people together around movement, play and the outdoors.",
      image: "/images/recreation.jpg",
      features: [
        "Group and community activity design",
        "Family-friendly formats",
        "Corporate and institutional recreation days",
        "Supervision and safety planning",
      ],
      benefits: [
        "Accessible to all ages and abilities",
        "Encourages active lifestyles",
        "Builds community and team spirit",
      ],
    },
    {
      id: "sports-programs",
      title: "Sports Programs & Experiences",
      short: "Structured sports programmes and curated sporting experiences.",
      description:
        "We design and manage sports programmes with defined goals, calendars and coordination, alongside sporting experiences built around participation and enjoyment.",
      image: "/images/programs.jpg",
      features: [
        "Programme design and calendar planning",
        "Coordination with coaches and venues",
        "Participant onboarding and communication",
        "Progress tracking and review",
      ],
      benefits: [
        "Clear structure for participants",
        "Consistent session quality",
        "Experiences designed around enjoyment of sport",
      ],
    },
    {
      id: "sports-infrastructure-operations",
      title: "Sports Infrastructure Operations",
      short: "Operational management of sports grounds, tracks and supporting infrastructure.",
      description:
        "We look after the operational side of sporting infrastructure, including grounds, tracks, courts and support areas, so that they remain safe, usable and well presented.",
      image: "/images/track-infra.jpg",
      features: [
        "Ground, track and court upkeep coordination",
        "Vendor and contractor coordination",
        "Asset and equipment registers",
        "Readiness checks before events",
      ],
      benefits: [
        "Infrastructure that stays match-ready",
        "Planned rather than reactive maintenance",
        "Clear visibility of asset condition",
      ],
    },
  ],
  facilities: [
    {
      id: "sports-facilities",
      title: "Sports Facilities",
      category: "Multi-sport",
      description:
        "Operation and management of courts, turfs and multi-sport spaces, with organised bookings and well-kept playing areas.",
      image: "/images/courts-aerial.jpg",
      highlights: ["Court and turf operations", "Slot and booking management", "Player-first upkeep"],
    },
    {
      id: "stadium-ground-management",
      title: "Stadium & Ground Management",
      category: "Stadiums & grounds",
      description:
        "Management of grounds and stadium environments, covering pitch readiness, match-day operations and spectator areas.",
      image: "/images/stadium.jpg",
      highlights: ["Pitch and ground readiness", "Match-day operations", "Spectator area coordination"],
    },
    {
      id: "training-environments",
      title: "Training Environments",
      category: "Training",
      description:
        "Athletic training spaces managed for focused, safe and productive sessions, from strength areas to practice lanes.",
      image: "/images/training.jpg",
      highlights: ["Session scheduling", "Equipment care", "Safe training layouts"],
    },
    {
      id: "recreational-facilities",
      title: "Recreational Facilities",
      category: "Recreation",
      description:
        "Recreational spaces for community fitness, play and leisure, organised so that everyone can take part comfortably.",
      image: "/images/yoga-outdoor.jpg",
      highlights: ["Community sessions", "Open-air activity areas", "All-age access"],
    },
    {
      id: "sporting-infrastructure",
      title: "Sporting Infrastructure",
      category: "Infrastructure",
      description:
        "Operational support for sporting infrastructure such as pools, tracks and indoor halls, with planned maintenance routines.",
      image: "/images/aquatics.jpg",
      highlights: ["Planned maintenance", "Safety and hygiene routines", "Vendor coordination"],
    },
    {
      id: "sports-activity-management",
      title: "Sports Activity Management",
      category: "Activities",
      description:
        "Management of day-to-day sports activities at a venue, including leagues, practice games and open play.",
      image: "/images/turf-night.jpg",
      highlights: ["League and open-play scheduling", "On-site coordination", "Participant communication"],
    },
  ],
  events: [
    {
      id: "demo-city-marathon",
      title: "City Marathon Showcase",
      type: "Sports Event",
      date: "2027-02-14",
      location: "Pune (demo venue)",
      description:
        "Sample event: a road running event with multiple distance categories, illustrating how race-day operations can be planned.",
      image: "/images/finish-line.jpg",
    },
    {
      id: "demo-track-meet",
      title: "Sprint & Relay Meet",
      type: "Sports Event",
      date: "2027-03-21",
      location: "Athletics track (demo venue)",
      description:
        "Sample event: a one-day track meet featuring sprint heats and team relays for clubs and institutions.",
      image: "/images/sports-management.jpg",
    },
    {
      id: "demo-football-cup",
      title: "Inter-Club Football Cup",
      type: "Tournament",
      date: "2027-04-10",
      location: "Football ground (demo venue)",
      description:
        "Sample tournament: a knockout football competition with group fixtures, officials and a final under lights.",
      image: "/images/tournament.jpg",
    },
    {
      id: "demo-badminton-open",
      title: "Open Badminton Championship",
      type: "Tournament",
      date: "2027-05-08",
      location: "Indoor hall (demo venue)",
      description:
        "Sample tournament: singles and doubles draws across age categories with scheduled court allocation.",
      image: "/images/badminton.jpg",
    },
    {
      id: "demo-family-fun-run",
      title: "Family Fun Run",
      type: "Recreational Activity",
      date: "2027-01-24",
      location: "City park (demo venue)",
      description:
        "Sample activity: a relaxed, untimed run for families with hydration points and volunteer support.",
      image: "/images/fun-run.jpg",
    },
    {
      id: "demo-weekend-ride",
      title: "Weekend Community Ride",
      type: "Recreational Activity",
      date: "2027-06-06",
      location: "Pune outskirts (demo route)",
      description:
        "Sample activity: a guided recreational cycling morning for riders of mixed experience.",
      image: "/images/recreation.jpg",
    },
  ],
  galleryCategories: ["Events", "Tournaments", "Facilities", "Recreation", "Athletes"],
  gallery: [
    { id: "g1", title: "Marathon start line", category: "Events", image: "/images/hero.jpg" },
    { id: "g2", title: "Stadium at dusk", category: "Facilities", image: "/images/stadium.jpg" },
    { id: "g3", title: "Under the lights", category: "Tournaments", image: "/images/tournament.jpg" },
    { id: "g4", title: "Out of the blocks", category: "Athletes", image: "/images/sports-management.jpg" },
    { id: "g5", title: "Morning ride", category: "Recreation", image: "/images/recreation.jpg" },
    { id: "g6", title: "Competition pool", category: "Facilities", image: "/images/aquatics.jpg" },
    { id: "g7", title: "Finish line moment", category: "Events", image: "/images/finish-line.jpg" },
    { id: "g8", title: "Smash point", category: "Tournaments", image: "/images/badminton.jpg" },
    { id: "g9", title: "Team huddle", category: "Athletes", image: "/images/team-huddle.jpg" },
    { id: "g10", title: "Floodlit turf", category: "Facilities", image: "/images/turf-night.jpg" },
    { id: "g11", title: "Family fun run", category: "Recreation", image: "/images/fun-run.jpg" },
    { id: "g12", title: "Race-day setup", category: "Events", image: "/images/event-management.jpg" },
  ],
  enquiries: [],
  activities: [],
  admin: {
    name: "Demo Administrator",
    email: "admin@marathonlegend369.com",
    password: "Marathon@#369",
  },
};

const KEY = "ml369-site-v1";
const SESSION_KEY = "ml369-admin-session";

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Stored content wins; anything missing falls back to the defaults. */
export function mergeWithDefaults(stored: unknown): SiteData {
  if (!isObject(stored)) return DEFAULTS;
  const out: Record<string, unknown> = { ...DEFAULTS };
  for (const key of Object.keys(DEFAULTS)) {
    const d = (DEFAULTS as unknown as Record<string, unknown>)[key];
    const s = stored[key];
    if (s === undefined || s === null) continue;
    if (Array.isArray(d)) {
      if (Array.isArray(s)) out[key] = s;
    } else if (isObject(d) && isObject(s)) {
      const merged: Record<string, unknown> = { ...d, ...s };
      if (key === "settings" && isObject(d["seo"]) && isObject(s["seo"])) {
        const seo: Record<string, unknown> = { ...d["seo"] };
        for (const p of Object.keys(seo)) {
          const ds = seo[p];
          const ss = s["seo"][p];
          if (isObject(ds) && isObject(ss)) seo[p] = { ...ds, ...ss };
        }
        merged["seo"] = seo;
      }
      out[key] = merged;
    }
  }
  return out as unknown as SiteData;
}

let state: SiteData | null = null;
const listeners = new Set<() => void>();

function read(): SiteData {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? mergeWithDefaults(JSON.parse(raw)) : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

function getSnapshot(): SiteData {
  if (state === null) state = read();
  return state;
}
function getServerSnapshot(): SiteData {
  return DEFAULTS;
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) {
      state = read();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSite(): SiteData {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function getSite(): SiteData {
  return getSnapshot();
}

export function newId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/** Pure: adds a line to the recent-activity log (newest first, capped). */
export function withActivity(data: SiteData, text: string, at = new Date().toISOString()): SiteData {
  return { ...data, activities: [{ id: newId(), text, at }, ...data.activities].slice(0, 40) };
}

/**
 * Applies a change and saves it. Returns false (and keeps the old content)
 * when the browser refuses to store it, e.g. the storage is full.
 */
export function updateSite(change: (d: SiteData) => SiteData, activity?: string): boolean {
  const current = getSnapshot();
  let next = change(current);
  if (activity) next = withActivity(next, activity);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  state = next;
  listeners.forEach((l) => l());
  return true;
}

export function resetSite() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  state = DEFAULTS;
  listeners.forEach((l) => l());
}

/** Pure: builds a new enquiry from the contact form. */
export function addEnquiry(
  data: SiteData,
  input: Omit<Enquiry, "id" | "status" | "createdAt">,
  at = new Date().toISOString(),
): SiteData {
  const enquiry: Enquiry = { ...input, id: newId(), status: "New", createdAt: at };
  return withActivity(
    { ...data, enquiries: [enquiry, ...data.enquiries] },
    `New enquiry from ${input.name}`,
    at,
  );
}

/** Demo-only check against the admin details kept in the browser. */
export function checkLogin(data: SiteData, email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === data.admin.email.trim().toLowerCase() &&
    password === data.admin.password
  );
}

export function isLoggedIn(): boolean {
  try {
    return window.localStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}
export function setLoggedIn(value: boolean) {
  try {
    if (value) window.localStorage.setItem(SESSION_KEY, "1");
    else window.localStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

/** Digits only, for wa.me links. Empty when no number has been set. */
export function whatsappLink(number: string): string {
  const digits = number.replace(/\D/g, "");
  return digits.length >= 8 ? `https://wa.me/${digits}` : "";
}
export function telLink(number: string): string {
  const cleaned = number.replace(/[^\d+]/g, "");
  return cleaned.replace(/\D/g, "").length >= 6 ? `tel:${cleaned}` : "";
}
export function webLink(url: string): string {
  const u = url.trim();
  if (!u) return "";
  return /^https?:\/\//i.test(u) ? u : `https://${u}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
