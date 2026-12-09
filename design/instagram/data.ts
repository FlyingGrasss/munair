export const INSTAGRAM_SIZE = { width: 1080, height: 1350 } as const;

export const SLIDES_PER_COMMITTEE = 1;
export const STAY_TUNED_SLIDES = 3;
export const STAY_TUNED_VARIANTS = 4;

export const INSTAGRAM_COLORS = {
  night: "#05080d",
  navy: "#0b1626",
  blue: "#156bc9",
  blueDark: "#0e459a",
  blueLight: "#8ab7da",
  mist: "#9cbdd9",
  ice: "#eaf2f7",
  muted: "#5a6a7a",
  white: "#ffffff",
} as const;

export type CommitteeDesign = {
  slug: string;
  order: string;
  abbr: string;
  name: string;
  expansion: string;
  purpose: string;
  kicker: string;
  image: string;
  commonsImage?: string;
  commonsBlueImage?: string;
  coverTitleSize: number;
  coverSubtitle: string;
  titleLines: string[];
  titleConnector?: string;
  slideTwoKicker: string;
  slideTwoTitle: string[];
  motto: string;
  agenda: string[];
  agendaDetails: string[];
  accent: string;
  imagePosition?: string;
  contextTitle?: string;
  contextDate?: string;
  contextText?: string;
};

export const COMMITTEE_DESIGNS: Record<string, CommitteeDesign> = {
  unfccc: {
    slug: "unfccc",
    order: "01",
    abbr: "UNFCCC",
    name: "UNFCCC",
    expansion: "UN Framework Convention on Climate Change",
    purpose: "Coordinating global climate action, finance and adaptation.",
    kicker: "Climate Action · Beginner",
    image: "/design/instagram/un-ocean-commons-blue.jpg",
    commonsImage: "/design/instagram/un-ocean-commons.jpg",
    commonsBlueImage: "/design/instagram/un-ocean-commons-blue.jpg",
    coverTitleSize: 160,
    coverSubtitle: "CLIMATE FINANCE & ADAPTATION",
    titleLines: ["UNFCCC"],
    slideTwoKicker: "THE CLIMATE ROOM",
    slideTwoTitle: ["THE PLANET", "IN THE ROOM."],
    motto: "Our Climate, Our Future",
    agenda: ["Climate finance and the loss-and-damage fund"],
    agendaDetails: ["Who pays for a warming planet — and who decides how the money moves."],
    accent: INSTAGRAM_COLORS.blueLight,
  },
  itu: {
    slug: "itu",
    order: "02",
    abbr: "ITU",
    name: "ITU",
    expansion: "International Telecommunication Union",
    purpose: "Connecting the world through shared digital standards.",
    kicker: "Digital Cooperation · Beginner",
    image: "/design/instagram/itu-blue.jpg",
    commonsImage: "/design/instagram/itu.jpg",
    commonsBlueImage: "/design/instagram/itu-blue.jpg",
    coverTitleSize: 184,
    coverSubtitle: "CONNECTIVITY & EMERGING TECH",
    titleLines: ["ITU"],
    slideTwoKicker: "CONNECT THE UNCONNECTED",
    slideTwoTitle: ["ONE WORLD.", "ONE NETWORK."],
    motto: "Connect the Unconnected",
    agenda: ["Universal connectivity and the digital divide"],
    agendaDetails: ["Spectrum, infrastructure, and the cost of leaving half the world offline."],
    accent: INSTAGRAM_COLORS.blueLight,
  },
  unwomen: {
    slug: "unwomen",
    order: "03",
    abbr: "UN WOMEN",
    name: "UN Women",
    expansion: "UN Entity for Gender Equality and Women's Empowerment",
    purpose: "Advancing gender equality and women's rights worldwide.",
    kicker: "Gender Equality · Beginner",
    image: "/design/instagram/un-women-blue.jpg",
    commonsImage: "/design/instagram/un-women-commons.jpg",
    commonsBlueImage: "/design/instagram/un-women-commons-blue.jpg",
    coverTitleSize: 166,
    coverSubtitle: "GENDER EQUALITY & WOMEN'S RIGHTS",
    titleLines: ["UN WOMEN"],
    slideTwoKicker: "EQUALITY IS A POLICY CHOICE",
    slideTwoTitle: ["HALF THE", "WORLD."],
    motto: "Equal Voices",
    agenda: ["Women in peace and security"],
    agendaDetails: ["Participation, protection, and the gap between resolutions and reality."],
    accent: INSTAGRAM_COLORS.blueLight,
  },
  iata: {
    slug: "iata",
    order: "04",
    abbr: "IATA",
    name: "IATA",
    expansion: "International Air Transport Association",
    purpose: "Representing and serving the global airline industry.",
    kicker: "Global Aviation · Intermediate",
    image: "/design/instagram/iata-blue.jpg",
    commonsImage: "/design/instagram/iata.jpg",
    commonsBlueImage: "/design/instagram/iata-blue.jpg",
    coverTitleSize: 184,
    coverSubtitle: "SAFETY, SUSTAINABILITY & TRADE",
    titleLines: ["IATA"],
    slideTwoKicker: "THE BUSINESS OF FLIGHT",
    slideTwoTitle: ["EVERY SEAT.", "EVERY ROUTE."],
    motto: "Freedom to Fly",
    agenda: ["Sustainable aviation fuel and emissions"],
    agendaDetails: ["Scaling clean fuel without pricing the world out of the sky."],
    accent: INSTAGRAM_COLORS.blueLight,
  },
  tua: {
    slug: "tua",
    order: "05",
    abbr: "TUA",
    name: "TUA",
    expansion: "Türkiye Uzay Ajansı",
    purpose: "Advancing Türkiye's space science and technology.",
    kicker: "Space Agency · Intermediate",
    image: "/design/instagram/tua-blue.jpg",
    commonsImage: "/design/instagram/tua.jpg",
    commonsBlueImage: "/design/instagram/tua-blue.jpg",
    coverTitleSize: 184,
    coverSubtitle: "TÜRKİYE'S SPACE PROGRAMME",
    titleLines: ["TUA"],
    slideTwoKicker: "SPACE FROM TÜRKİYE",
    slideTwoTitle: ["A NEW", "ORBIT."],
    motto: "Reach for Orbit",
    agenda: ["Space science and satellite capability"],
    agendaDetails: ["Building Türkiye's research capacity beyond the atmosphere."],
    accent: INSTAGRAM_COLORS.blueLight,
  },
  icao: {
    slug: "icao",
    order: "06",
    abbr: "ICAO",
    name: "ICAO",
    expansion: "International Civil Aviation Organization",
    purpose: "Setting global standards for safe, secure and sustainable flight.",
    kicker: "International Civil Aviation · Beginner",
    image: "/design/instagram/icao-blue.jpg",
    commonsImage: "/design/instagram/icao.jpg",
    commonsBlueImage: "/design/instagram/icao-blue.jpg",
    coverTitleSize: 184,
    coverSubtitle: "STANDARDS FOR GLOBAL FLIGHT",
    titleLines: ["ICAO"],
    slideTwoKicker: "SAFE SKIES, SHARED RULES",
    slideTwoTitle: ["ONE SKY.", "ONE STANDARD."],
    motto: "Safe Skies",
    agenda: ["Unmanned aircraft and airspace integration"],
    agendaDetails: ["Safety, surveillance, and the rules for a sky full of drones."],
    accent: INSTAGRAM_COLORS.blueLight,
  },
  g20: {
    slug: "g20",
    order: "07",
    abbr: "G20",
    name: "G20",
    expansion: "Group of Twenty",
    purpose: "Coordinating global economic policy and cooperation.",
    kicker: "Global Governance · Intermediate",
    image: "/design/instagram/g20-blue.jpg",
    commonsImage: "/design/instagram/g20.jpg",
    commonsBlueImage: "/design/instagram/g20-blue.jpg",
    coverTitleSize: 184,
    coverSubtitle: "ECONOMY, ENERGY & TRADE",
    titleLines: ["G20"],
    slideTwoKicker: "THE WORLD ECONOMY",
    slideTwoTitle: ["POWER AND", "PROSPERITY."],
    motto: "Shared Growth",
    agenda: ["Debt, inflation and development finance"],
    agendaDetails: ["Stability, sovereign debt, and the price of a global slowdown."],
    accent: INSTAGRAM_COLORS.blueLight,
  },
  court: {
    slug: "court",
    order: "08",
    abbr: "COURT",
    name: "International Court",
    expansion: "International Court of Justice",
    purpose: "Settling disputes between states under international law.",
    kicker: "International Law · Advanced",
    image: "/design/instagram/court-blue.jpg",
    commonsImage: "/design/instagram/court.jpg",
    commonsBlueImage: "/design/instagram/court-blue.jpg",
    coverTitleSize: 170,
    coverSubtitle: "SOVEREIGNTY ON TRIAL",
    titleLines: ["COURT"],
    slideTwoKicker: "LAW BETWEEN NATIONS",
    slideTwoTitle: ["WHO DECIDES", "WHAT IS LAWFUL?"],
    motto: "Justice Among Nations",
    agenda: ["Jurisdiction and state responsibility"],
    agendaDetails: ["When states disagree, who has the authority to decide?"],
    accent: INSTAGRAM_COLORS.blueLight,
  },
  tbmm: {
    slug: "tbmm",
    order: "09",
    abbr: "TBMM",
    name: "TBMM",
    expansion: "Türkiye Büyük Millet Meclisi",
    purpose: "Türkiye's national parliament and legislative authority.",
    kicker: "Turkish Parliament · İleri Seviye",
    image: "/design/instagram/tbmm-blue.jpg",
    commonsImage: "/design/instagram/tbmm.jpg",
    commonsBlueImage: "/design/instagram/tbmm-blue.jpg",
    coverTitleSize: 184,
    coverSubtitle: "TÜRKİYE, 1977–1980",
    titleLines: ["TBMM"],
    slideTwoKicker: "THE 16TH TERM",
    slideTwoTitle: ["A NATION", "IN TRANSITION."],
    motto: "The 16th Term",
    agenda: ["Coalition politics and governability"],
    agendaDetails: ["1977–1980: a parliament learning to govern through compromise."],
    accent: INSTAGRAM_COLORS.blueLight,
    contextTitle: "THE 16TH TERM",
    contextDate: "1977–1980",
    contextText: "Coalition governments, economic crisis, and the road to 1980.",
  },
  "house-of-the-dragons": {
    slug: "house-of-the-dragons",
    order: "10",
    abbr: "F-JCC",
    name: "F-JCC: House of the Dragons",
    expansion: "Fictional Joint Crisis Committee",
    purpose: "A crisis simulation inside the world of House of the Dragons.",
    kicker: "Fictional Joint Crisis · Advanced",
    image: "/design/instagram/house-of-the-dragons-blue.jpg",
    commonsImage: "/design/instagram/house-of-the-dragons.jpg",
    commonsBlueImage: "/design/instagram/house-of-the-dragons-blue.jpg",
    coverTitleSize: 118,
    coverSubtitle: "A TARGARYEN CIVIL WAR, REIMAGINED.",
    titleLines: ["HOUSE", "DRAGONS"],
    titleConnector: "OF THE",
    slideTwoKicker: "THE DANCE OF THE DRAGONS",
    slideTwoTitle: ["TWO COURTS.", "ONE THRONE."],
    motto: "Fire & Blood",
    agenda: ["The succession of the Iron Throne"],
    agendaDetails: ["Who has the stronger claim — the king's named heir, or his eldest son?"],
    accent: "#b9c9d6",
  },
};

export const DESIGN_LIST = [
  "unfccc",
  "itu",
  "unwomen",
  "iata",
  "tua",
  "icao",
  "g20",
  "court",
  "tbmm",
  "house-of-the-dragons",
].map((slug) => COMMITTEE_DESIGNS[slug]);

export function getCommitteeDesign(slug: string) {
  return COMMITTEE_DESIGNS[slug];
}

export const STAY_TUNED = {
  slug: "stay-tuned",
  dates: "5 – 6 – 7 MARCH 2027",
  city: "İZMİR",
  edition: "MUNAIR'27",
  kicker: "MODEL UNITED NATIONS OF AVIATION",
} as const;
