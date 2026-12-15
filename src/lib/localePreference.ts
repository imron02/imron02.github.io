export type Locale = "en" | "id";

const STORAGE_KEY = "imron:locale";

export function readLocalePreference(): Locale {
  try {
    const preference = window.localStorage.getItem(STORAGE_KEY);
    return preference === "en" || preference === "id" ? preference : "id";
  } catch {
    return "id";
  }
}

export function writeLocalePreference(locale: Locale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    /* storage can be unavailable in private mode */
  }
}
