import { profile } from "../profile";
import type { Profile } from "../profile";
import type { Locale } from "../../lib/localePreference";

export type ProfileCopy = Pick<
  Profile,
  | "title"
  | "specializationLabel"
  | "currentFocus"
  | "alignment"
  | "workMode"
  | "tagline"
  | "bio"
  | "aboutIntro"
  | "availability"
  | "yearsOfExperience"
>;

const profileCopyId: ProfileCopy = {
  title: "Frontend Senior",
  specializationLabel: "Pengembangan Frontend",
  currentFocus: "Aplikasi Web & Seluler",
  alignment: "Perajin Produk",
  workMode: "Utamakan Remote",
  tagline:
    "Saya membangun antarmuka produk yang cepat dan aksesibel dengan React, TypeScript, serta pola pikir sistem desain.",
  bio: "Bersemangat membangun pengalaman digital modern melalui rekayasa frontend, pemecahan masalah kreatif, dan pembelajaran berkelanjutan.",
  aboutIntro:
    "Pengembang frontend yang berfokus pada kualitas produk, sistem desain, dan antarmuka yang terasa mudah digunakan.",
  yearsOfExperience: "10+ tahun",
  availability: "Terbuka untuk peluang",
};

export function getProfileCopy(locale: Locale): ProfileCopy {
  return locale === "en" ? profile : profileCopyId;
}
