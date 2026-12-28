export function own<T>(record: Record<string, T>, key: string): T | undefined {
  return Object.hasOwn(record, key) ? record[key] : undefined;
}

export function parseLevel(text: string): "Beginner" | "Intermediate" | "Advanced" | null {
  const value = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replaceAll("ı", "i").toLowerCase();
  if (value.includes("beginner")) return "Beginner";
  if (value.includes("intermediate")) return "Intermediate";
  if (value.includes("advanced") || value.includes("ileri")) return "Advanced";
  return null;
}

/** DB description prefix ("Beginner · ...") wins; the design label is only a fallback. */
export function committeeLevel(description: string, designLabel = ""): string {
  return parseLevel(description.split("·")[0]) ?? parseLevel(designLabel) ?? "To be announced";
}

export type CommitteeLocale = "en" | "tr";

export type CommitteeLabels = {
  agenda: string;
  level: string;
  studyGuide: string;
  academicTeam: string;
  tba: string;
  roles: Record<string, string>;
  levels: Record<string, string>;
};

const LABELS: Record<CommitteeLocale, CommitteeLabels> = {
  en: {
    agenda: "Agenda",
    level: "Level",
    studyGuide: "Committee Study Guide",
    academicTeam: "Academic Team",
    tba: "To be announced",
    roles: {},
    levels: {},
  },
  tr: {
    agenda: "Gündem Maddesi",
    level: "Seviye",
    studyGuide: "Çalışma Rehberi",
    academicTeam: "Akademik Ekip",
    tba: "Duyurulacak",
    roles: { "Under Secretary-General": "Komite Müsteşarı", "Academic Assistant": "Komite Akademik Asistanı" },
    levels: { Beginner: "Başlangıç", Intermediate: "Orta Seviye", Advanced: "İleri Seviye", "To be announced": "Duyurulacak" },
  },
};

export function committeeLabels(turkish = false): CommitteeLabels {
  return LABELS[turkish ? "tr" : "en"];
}

export function roleLabel(labels: CommitteeLabels, role: string): string {
  return own(labels.roles, role) ?? role;
}

export function levelLabel(labels: CommitteeLabels, level: string): string {
  return own(labels.levels, level) ?? level;
}
