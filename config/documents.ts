// Site-wide downloadable documents. Drop the file into /public/documents with the exact
// filename below and the download button starts working on the next deploy. No other change needed.
export type SiteDocument = { title: string; meta: string; url: string };

export const RULES_OF_PROCEDURE_FILE: SiteDocument = {
  title: "MUNAIR'27 Rules of Procedure",
  meta: "PDF document",
  url: "/documents/munair27-rules-of-procedure.pdf",
};
