import type { ApplicationType, PublicCommittee, PublicTeamMember, QuestionDefinition, SiteSettings } from "@/types/conference";

const grades = ["Preparation Grade", "9th Grade", "10th Grade", "11th Grade", "12th Grade", "Graduate"];
const englishLevels = ["Beginner", "Intermediate", "Advanced", "Fluent"];
const dietary = ["No preference", "Vegetarian", "Vegan", "Gluten-free", "Dairy-free", "Other"];
const committees = ["UNFCCC", "ITU", "UN Women", "IATA", "TUA", "ICAO", "G20", "International Court of Justice", "TBMM", "F-JCC: House of the Dragon"];

const q = (id: string, label: string, type: QuestionDefinition["type"] = "shortText", required = false, extra: Partial<QuestionDefinition> = {}): QuestionDefinition =>
  ({ id, label, type, required, ...extra });

const personal = (): QuestionDefinition[] => [
  q("fullName", "Full name", "shortText", true, { placeholder: "Your full name" }),
  q("email", "Email address", "email", true, { placeholder: "you@example.com" }),
  q("phoneNumber", "Phone number", "phone", true, { placeholder: "+90 5xx xxx xx xx" }),
  q("birthDate", "Birth date", "date", true),
  q("school", "School", "shortText", true),
  q("grade", "Grade / level", "dropdown", true, { options: grades }),
];

const preferences = (): QuestionDefinition[] => [
  q("choice1", "First committee preference", "dropdown", true, { options: committees }),
  q("choice2", "Second committee preference", "dropdown", false, { options: committees }),
  q("choice3", "Third committee preference", "dropdown", false, { options: committees }),
];

const commonEnd = (): QuestionDefinition[] => [
  q("experience", "Previous MUN experience", "longText"),
  q("motivationLetter", "Motivation letter", "longText", true, { minWords: 150 }),
  q("dietaryPreferences", "Dietary preference", "dropdown", false, { options: dietary }),
  q("additionalInfo", "Anything else we should know?", "longText"),
  q("privacyConsent", "I have read and accept the privacy notice", "dropdown", true, { options: ["I accept"] }),
];

const questions: Record<ApplicationType, QuestionDefinition[]> = {
  delegate: [...personal(), q("englishLevel", "English level", "dropdown", true, { options: englishLevels }), ...preferences(), ...commonEnd()],
  chair: [
    ...personal(), ...preferences(),
    q("experience", "Previous chairing and MUN experience", "longText", true),
    q("motivationLetter", "Motivation letter", "longText", true, { minWords: 150 }),
    q("scenario", "How would you restore productive debate in a divided committee?", "longText", true),
    ...commonEnd().slice(2),
  ],
  delegation: [
    q("schoolName", "School or organization", "shortText", true),
    q("numberOfDelegates", "Number of delegates", "number", true),
    q("contactEmail", "Head delegate / advisor email", "email", true),
    q("delegateFullName", "Delegate full name", "shortText", true),
    q("delegateBirthDate", "Birth date", "date", true),
    q("choice1", "First committee preference", "dropdown", true, { options: committees }),
    q("choice2", "Second committee preference", "dropdown", false, { options: committees }),
    q("delegateEnglishLevel", "English level", "dropdown", true, { options: englishLevels }),
    q("delegateEmail", "Delegate email", "email", true),
    q("delegatePhoneNumber", "Delegate phone", "phone", true),
    q("delegateGrade", "Grade / level", "dropdown", true, { options: grades }),
    q("delegateExperience", "Previous MUN experience", "longText"),
    q("delegateDietaryPreferences", "Dietary preference", "dropdown", false, { options: dietary }),
  ],
  press: [...personal(), q("experience", "Previous press or media experience", "longText"), q("portfolio", "Portfolio link", "shortText"), q("motivationLetter", "Motivation letter", "longText", true, { minWords: 150 }), ...commonEnd().slice(2)],
  admin: [...personal(), q("experience", "Previous event experience", "longText"), q("scenario", "How would you respond to an urgent operational problem during the conference?", "longText", true), q("motivationLetter", "Motivation letter", "longText", true, { minWords: 150 }), ...commonEnd().slice(2)],
};

export const DEFAULT_SETTINGS: SiteSettings = {
  conference: {
    id: "munair27",
    brandName: "MUNAIR",
    shortName: "MUNAIR'27",
    displayName: "MUNAIR'27",
    fullName: "Air Model United Nations",
    sessionName: "Third Official Session of MUNAIR",
    dates: "5-6-7 March 2027",
    startDateIso: "2027-03-05T09:00:00+03:00",
    endDateIso: "2027-03-07T18:00:00+03:00",
    year: 2027,
    hashtag: "#wingsofdiplomacy",
    siteUrl: "https://www.modelunair.com",
    contactEmail: "airmodelunitednations@gmail.com",
    senderEmail: "MUNAIR <applications@example.com>",
    instagramUrl: "https://www.instagram.com/modelunair/",
    instagramHandle: "@modelunair",
    location: { venue: "Havajet Aviation High School", city: "İzmir", country: "Türkiye" },
    organizer: { name: "MUNAIR Organization Team", creditName: "Emre Bozkurt", creditUrl: "https://www.instagram.com/emre.bozqurt/" },
  },
  sections: { about: true, letters: true, committees: true, team: true, applications: true, contact: true },
  applicationsClosed: false,
  applications: [
    { id: "delegate", enabled: true, externalLinkEnabled: true, externalUrl: "/", title: "Delegate", formTitle: "Delegate Application", description: "Represent a nation, research global issues, and turn debate into practical diplomacy." },
    { id: "chair", enabled: true, externalLinkEnabled: true, externalUrl: "/", title: "Chairboard", formTitle: "Chairboard Application", description: "Guide procedure, protect productive debate, and help every delegate contribute." },
    { id: "delegation", enabled: true, externalLinkEnabled: true, externalUrl: "/", title: "Delegation", formTitle: "Delegation Application", description: "Bring your school or organization to MUNAIR as one coordinated delegation." },
    { id: "press", enabled: true, externalLinkEnabled: true, externalUrl: "/", title: "Press", formTitle: "Press Application", description: "Document the conference through reporting, photography, and visual storytelling." },
    { id: "admin", enabled: true, externalLinkEnabled: true, externalUrl: "/", title: "Admin", formTitle: "Admin Application", description: "Keep the conference moving through communication, logistics, and participant support." },
  ],
  form: { minimumDelegates: 4, committeePreferenceCount: 3, questions },
  letters: [{
    id: "secretary-general", titlePrefix: "Letter from the", titleHighlight: "Secretary-General", opening: "Dear Participants",
    paragraphs: [
      "It is my pleasure to welcome you to {shortName}, the third official session of Air Model United Nations. At Havajet Aviation High School, delegates will meet across borders and perspectives to turn careful research into purposeful debate.",
      "Our team is building a conference where first-time and experienced delegates can speak with confidence, negotiate with respect, and leave each room with a wider view of the world. We look forward to welcoming you to İzmir.",
    ],
    author: "Rüzgar Efe Taşın — Secretary-General",
  }],
};

const defaultUpdatedAt = "2026-09-26T00:00:00.000Z";

export const DEFAULT_COMMITTEES: PublicCommittee[] = [
  { id: -1, name: "UNFCCC", slug: "unfccc", imageUrl: null, description: "Beginner · Coordinating global climate action, finance and adaptation.", documents: [], updatedAt: defaultUpdatedAt },
  { id: -2, name: "ITU", slug: "itu", imageUrl: null, description: "Beginner · Connecting the world through shared digital standards.", documents: [], updatedAt: defaultUpdatedAt },
  { id: -3, name: "UN Women", slug: "unwomen", imageUrl: null, description: "Beginner · Advancing gender equality and women's rights worldwide.", documents: [], updatedAt: defaultUpdatedAt },
  { id: -4, name: "IATA", slug: "iata", imageUrl: null, description: "Intermediate · Representing and serving the global airline industry.", documents: [], updatedAt: defaultUpdatedAt },
  { id: -5, name: "TUA", slug: "tua", imageUrl: null, description: "Intermediate · Advancing Türkiye's space science and technology.", documents: [], updatedAt: defaultUpdatedAt },
  { id: -6, name: "ICAO", slug: "icao", imageUrl: null, description: "Beginner · Setting global standards for safe, secure and sustainable flight.", documents: [], updatedAt: defaultUpdatedAt },
  { id: -7, name: "G20", slug: "g20", imageUrl: null, description: "Intermediate · Coordinating global economic policy and cooperation.", documents: [], updatedAt: defaultUpdatedAt },
  { id: -8, name: "International Court of Justice", slug: "court", imageUrl: null, description: "Advanced · Settling disputes between states under international law.", documents: [], updatedAt: defaultUpdatedAt },
  { id: -9, name: "TBMM", slug: "tbmm", imageUrl: null, description: "İleri Seviye · Türkiye's national parliament and legislative authority.", documents: [], updatedAt: defaultUpdatedAt },
  { id: -10, name: "F-JCC: House of the Dragon", slug: "house-of-the-dragons", imageUrl: null, description: "Advanced · A crisis simulation inside the world of House of the Dragons.", documents: [], updatedAt: defaultUpdatedAt },
];

export const DEFAULT_TEAM: PublicTeamMember[] = [
  { id: -1, name: "Rüzgar Efe Taşın", slug: "secretary-general", role: "Secretary-General", imageUrl: null, bio: "Leads the conference vision and represents the MUNAIR secretariat.", instagram: null, updatedAt: defaultUpdatedAt },
  { id: -2, name: "Director-General", slug: "director-general", role: "Director-General", imageUrl: null, bio: "Oversees the conference's internal operations and supports the Secretary-General.", instagram: null, updatedAt: defaultUpdatedAt },
  { id: -3, name: "Deputy Secretary-General", slug: "deputy-secretary-general", role: "Deputy Secretary-General", imageUrl: null, bio: "Supports the Secretary-General and coordinates across the secretariat.", instagram: null, updatedAt: defaultUpdatedAt },
  { id: -4, name: "Academic Supervisor", slug: "academic-supervisor", role: "Academic Supervisor", imageUrl: null, bio: "Leads academic standards, committee preparation, and delegate resources.", instagram: null, updatedAt: defaultUpdatedAt },
  { id: -5, name: "MUNAIR Academic Team", slug: "academic-team", role: "Academic Team", imageUrl: null, bio: "Guides committee preparation, academic standards, and chairboard coordination.", instagram: null, updatedAt: defaultUpdatedAt },
  { id: -6, name: "MUNAIR Organization Team", slug: "organization-team", role: "Organization Team", imageUrl: null, bio: "Coordinates the organization team and the conference’s operational plan.", instagram: null, updatedAt: defaultUpdatedAt },
];

export const APPLICATION_TYPES = DEFAULT_SETTINGS.applications.map((item) => item.id);

export function formatConferenceText(text: string, settings: SiteSettings = DEFAULT_SETTINGS) {
  return text.replaceAll("{sessionName}", settings.conference.sessionName).replaceAll("{dates}", settings.conference.dates).replaceAll("{shortName}", settings.conference.shortName);
}
