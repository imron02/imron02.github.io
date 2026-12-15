import type { ExperienceItem } from "../experience";
import type { Locale } from "../../lib/localePreference";

type ExperienceCopy = Pick<
  ExperienceItem,
  "company" | "role" | "start" | "end" | "summary" | "achievements"
>;

const experienceCopyId: Record<string, ExperienceCopy> = {
  "Mindstores / WIR Group|2024": {
    company: "Mindstores / WIR Group",
    role: "Pengembang Fullstack",
    start: "2024",
    end: "SEKARANG",
    summary:
      "Platform ritel virtual dan perdagangan yang memungkinkan pemilik toko independen mengelola bisnis digital, menjual produk, dan menyediakan layanan digital melalui aplikasi seluler.",
    achievements: [
      "Mengembangkan dan memelihara aplikasi Android Alfamind",
      "Membangun fitur aplikasi seluler menggunakan React Native dan Expo",
      "Mengintegrasikan fungsi frontend dengan layanan backend Frappe",
      "Mengerjakan penemuan produk, performa aplikasi, dan UX",
      "Menerapkan integrasi aplikasi dan fungsi platform seluler",
    ],
  },
  "My InOut (iO)|APR 2026": {
    company: "My InOut (iO)",
    role: "Pengembang Web · Paruh Waktu",
    start: "APR 2026",
    end: "AGU 2026",
    summary: "Pengembangan web paruh waktu dengan React, Next.js, dan Tailwind CSS.",
  },
  "Corom Music Entertainment|SEP 2024": {
    company: "Corom Music Entertainment",
    role: "Pengembang Perangkat Lunak · Lepas",
    start: "SEP 2024",
    end: "NOV 2024",
    summary:
      "Berkontribusi pada integrasi aplikasi dan alur validasi dalam pekerjaan kontrak paralel bersama proyek Mindstores.",
  },
  "Meteor Inovasi Digital|2022": {
    company: "Meteor Inovasi Digital",
    role: "Pengembang Perangkat Lunak",
    start: "2022",
    end: "2024",
    summary:
      "Mengerjakan pengembangan aplikasi web dan solusi produk digital — antarmuka React serta layanan Laravel dan NestJS.",
  },
  "Dataon|2016": {
    company: "Dataon",
    role: "Pengembang Web",
    start: "2016",
    end: "2018",
    summary: "Mengerjakan pengembangan aplikasi web dan seluler untuk berbagai produk perusahaan.",
  },
  "Freelance|2014": {
    company: "Lepas",
    role: "Pengembang Web Senior",
    start: "2014",
    end: "2016",
    summary:
      "Bekerja mandiri dalam proyek pengembangan web, membangun aplikasi dan menghadirkan solusi untuk beragam kebutuhan.",
  },
  "Xinix|2013": {
    company: "Xinix",
    role: "Pengembang Web Junior",
    start: "2013",
    end: "2014",
    summary:
      "Memulai perjalanan profesional di bidang pengembangan perangkat lunak dengan fokus pada aplikasi web.",
  },
};

export function getExperienceCopy(locale: Locale, item: ExperienceItem): ExperienceCopy {
  if (locale === "en") return item;
  return experienceCopyId[`${item.company}|${item.start}`] ?? item;
}
