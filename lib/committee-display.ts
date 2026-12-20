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
