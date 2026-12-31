// Guest naming rules shared by the /admin link generator and the personalised invitation page.

export const PREFIXES = [
  { label: "Mr.", code: "mr", format: (n: string) => `Mr. ${n}` },
  { label: "Mrs.", code: "mrs", format: (n: string) => `Mrs. ${n}` },
  { label: "Miss", code: "miss", format: (n: string) => `Miss ${n}` },
  { label: "Mr. & Mrs.", code: "mr-mrs", format: (n: string) => `Mr. & Mrs. ${n}` },
  { label: "Family", code: "family", format: (n: string) => `${n} and Family` },
  // The greeting already starts with "Dear", so this option leaves the name as it is.
  { label: "Dear", code: "", format: (n: string) => n },
] as const;

export const MAX_NAME = 80;

export const cleanName = (raw: string) => raw.replace(/\s+/g, " ").trim().slice(0, MAX_NAME).trim();

export function displayName(code: string, rawName: string) {
  const name = cleanName(rawName);
  if (!name) return "";
  return (PREFIXES.find((p) => p.code === code)?.format ?? ((n: string) => n))(name);
}

/** `{baseURL}/{guestName}`, plus `?p=` when a prefix has to travel with the link. */
export function guestLink(baseUrl: string, code: string, rawName: string) {
  // also encode the punctuation chat apps tend to cut off the end of a link
  const name = encodeURIComponent(cleanName(rawName)).replace(/[!'()*.]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
  return `${baseUrl.replace(/\/+$/, "")}/${name}${code ? `?p=${code}` : ""}`;
}
