// Static people and photo content for the public pages. Edit here, then deploy.
// Photos: put the file under /public and reference it as "/people/<file>.jpg".
// Anything left without an image falls back to the MUNAIR emblem.

export type Person = { name: string; role: string; imageUrl?: string };

/** Letters for the executive board pages. The Secretary-General's letter comes from the admin letters setting. */
export const EXEC_LETTERS: Record<string, { opening: string; paragraphs: string[] }> = {
  "director-general": { opening: "Dear Participants", paragraphs: [] },
  "deputy-secretary-general": { opening: "Dear Participants", paragraphs: [] },
  "academic-supervisor": { opening: "Dear Participants", paragraphs: [] },
};

/** Organization team, in the order of the "MUNAIR'27 Organization" group description. */
export const ORGANIZATION_TEAM: Person[] = [
  { name: "Tolga Börklü", role: "Co-Director of Security" },
  { name: "Kaan Şen", role: "Co-Director of Security" },
  { name: "Alperen Burak Aygün", role: "Director of Logistics" },
  { name: "Ege Güven", role: "Director of Design" },
  { name: "Emre Bozkurt", role: "Director of IT" },
  { name: "Sude Özdinç", role: "Co-Director of Social Media" },
  { name: "Berk Vatansever", role: "Co-Director of Social Media" },
  { name: "Tılsım Kırcalı", role: "Co-Director of Press" },
  { name: "Defne Özdemir", role: "Co-Director of Press" },
  { name: "Yağız Efe Durmaz", role: "Deputy Director of Press" },
  { name: "Deniz Ayyıldız", role: "Director of Public Relations" },
  { name: "Bade Kızılgün", role: "Deputy Director of Public Relations" },
  { name: "Mehmet Tekin", role: "Director of Admin" },
  { name: "Deniz Keskin", role: "Deputy Director of Admin" },
  { name: "Cengiz Yalın Akhan", role: "Director of Entertainment" },
  { name: "İrem Paksoy", role: "Deputy Director of Entertainment" },
];

/** Academic team per committee, keyed by committee slug. Empty = "to be announced" slots are shown. */
export const COMMITTEE_ACADEMICS: Record<string, Person[]> = {};

export const ACADEMIC_PLACEHOLDERS: Person[] = [
  { name: "To be announced", role: "Under Secretary-General" },
  { name: "To be announced", role: "Academic Assistant" },
];

/** Venue photos for the carousels. Empty arrays show a placeholder slide. */
export const VENUE_PHOTOS = {
  conference: [] as string[],
  ceremony: [] as string[],
  accommodation: [] as string[],
};
