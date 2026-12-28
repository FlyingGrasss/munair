export type CommitteePost = { slug: string; image: string; agenda: string; wide?: boolean; turkish?: boolean };

/** Official committee posts, in the order of the @modelunair Instagram grid (top to bottom). */
export const COMMITTEE_POSTS: CommitteePost[] = [
  { slug: "tbmm", image: "/committees/tbmm.jpg", agenda: "XVI. Dönem", wide: true, turkish: true },
  { slug: "house-of-the-dragons", image: "/committees/house-of-the-dragons.jpg", agenda: "Dance of the Dragons" },
  { slug: "court", image: "/committees/court.jpg", agenda: "Bosnia and Herzegovina v. Serbia and Montenegro – Application of the Convention on the Prevention and Punishment of the Crime of Genocide" },
  { slug: "g20", image: "/committees/g20.jpg", agenda: "Strengthening Global Food Security through Resilient Supply Chains and Sustainable Agricultural Investment" },
  { slug: "icao", image: "/committees/icao.jpg", agenda: "Creating Sustainable Solutions to Address the Global Shortage of Pilots and Aviation Technicians" },
  { slug: "tua", image: "/committees/tua.jpg", agenda: "Türkiye’nin Uzay Keşfinin Geleceği: Uluslararası İş Birliği ve Stratejik Bağımsızlık Yoluyla Ulusal Uzay Kabiliyetlerinin Geliştirilmesi", turkish: true },
  { slug: "iata", image: "/committees/iata.jpg", agenda: "The Resilience of Global Aviation Networks Amid Geopolitical Conflicts and Economic Instability" },
  { slug: "itu", image: "/committees/itu.jpg", agenda: "Bridging the Global Digital Divide: Expanding Affordable Internet Access in Underserved and Rural Regions" },
  { slug: "unwomen", image: "/committees/unwomen.jpg", agenda: "Combating Gender-Based Violence through Stronger Legal Protections and Survivor Support Systems" },
  { slug: "unfccc", image: "/committees/unfccc.jpg", agenda: "Creating a Pathway for Implementing the Transition Away from Fossil Fuels while Ensuring Energy Security and a Just Transition" },
];

export function committeePost(slug: string) {
  return COMMITTEE_POSTS.find((post) => post.slug === slug);
}

/** Display names agreed with the team where the stored committee name differs. */
const COMMITTEE_NAMES: Record<string, string> = {
  court: "International Court of Justice",
  "house-of-the-dragons": "F-JCC: House of the Dragon",
};

export function committeeName(slug: string, fallback: string): string {
  return Object.hasOwn(COMMITTEE_NAMES, slug) ? COMMITTEE_NAMES[slug] : fallback;
}

/** Committees without a post keep their admin order after the posted ones. */
export function sortByPost<T extends { slug: string }>(committees: T[]): T[] {
  const rank = ({ slug }: T) => {
    const index = COMMITTEE_POSTS.findIndex((post) => post.slug === slug);
    return index < 0 ? COMMITTEE_POSTS.length : index;
  };
  return [...committees].sort((a, b) => rank(a) - rank(b));
}
