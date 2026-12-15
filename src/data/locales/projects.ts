import type { Locale } from "../../lib/localePreference";
import type { Project } from "../projects";

export type ProjectCopy = Pick<Project, "title" | "sector" | "description" | "summary">;

export const projectCopyId: Partial<Record<string, ProjectCopy>> = {
  q001: {
    title: "ALFAMIND",
    sector: "SELULER / NIAGA",
    description:
      "Platform ritel dan niaga virtual bagi pemilik toko mandiri—menjual produk dan layanan digital melalui ponsel.",
    summary:
      "Aplikasi niaga seluler untuk membantu wirausaha ritel kecil mengelola produk, penjualan, dan layanan digital.",
  },
  q002: {
    title: "COROM",
    sector: "SELULER / TEKNOLOGI MUSIK / JEPANG",
    description:
      "Platform bagi musisi independen: komunitas, program belajar, dan pengalaman musik live dalam satu tempat.",
  },
  q003: {
    title: "MYINOUT PORTAL",
    sector: "WEB / PORTAL",
    description:
      "Platform keuangan kolaboratif berbasis AI yang menyatukan keuangan pribadi, keluarga, dan bisnis dalam satu portal.",
  },
  q004: {
    title: "TALENTDNA",
    sector: "WEB / AI / TALENTA",
    description:
      "Platform pencarian talenta berbasis AI yang memetakan DRIVE, NETWORK, dan ACTION untuk mengungkap potensi alami.",
  },
  q005: {
    title: "EKSPERIMEN AI",
    sector: "EKSPERIMENTAL / AI",
    description:
      "Eksplorasi pribadi tentang LLM, RAG, agen, dan alur kerja rekayasa berbantuan AI.",
  },
  q006: {
    title: "ANANTA VILLA",
    sector: "WEB / HOSPITALITAS",
    description: "Situs vila elegan untuk destinasi akomodasi di Bali.",
  },
  q007: {
    title: "SUBWAY LOYALTY",
    sector: "SELULER / LOYALITAS",
    description: "Pengalaman loyalitas dan hadiah pelanggan yang terhubung dengan Subway.",
  },
  q008: {
    title: "YUMMYSHOP",
    sector: "SELULER / NIAGA MAKANAN",
    description:
      "Niaga makanan online untuk pedagang: penjualan, pengantaran, dan catatan transaksi.",
  },
  q009: {
    title: "VELOsofi",
    sector: "SELULER / GAYA HIDUP",
    description: "Aplikasi hadiah gaya hidup dengan misi, poin, dan penukaran voucher.",
  },
  q010: {
    title: "MUSIKBAGUS",
    sector: "WEB / KOMUNITAS MUSIK",
    description: "Platform yang menghubungkan musisi dan penggemar untuk menemukan musik.",
  },
  q011: {
    title: "ROOMME MOBILE",
    sector: "SELULER / TEKNOLOGI PROPERTI",
    description: "Aplikasi pencarian indekos dengan daftar kamar dan komunitas penghuni.",
  },
  q012: {
    title: "BOOSTPENJUAL",
    sector: "SELULER / PEDAGANG",
    description: "Aplikasi loyalitas pedagang dengan promosi digital dan hadiah.",
  },
  q013: {
    title: "BOOSTPLAY",
    sector: "SELULER / GAMIFIKASI",
    description: "Aplikasi gamifikasi belanja—mainkan gim dan dapatkan kupon Boost.",
  },
  q014: {
    title: "BOOSTPRENEUR",
    sector: "SELULER / AGEN LAPANGAN",
    description:
      "Aplikasi agen lapangan untuk mendaftarkan dan memvalidasi pedagang di seluruh jaringan.",
  },
  q015: {
    title: "IDTALENT",
    sector: "WEB / TEKNOLOGI SDM",
    description:
      "Platform pengembangan talenta dan karier yang menghubungkan individu dan organisasi.",
  },
  q016: {
    title: "FLUTTER ASIA",
    sector: "SELULER / SOSIAL",
    description:
      "Aplikasi penemuan sosial untuk menemukan dan mencocokkan diri dengan orang di sekitar.",
  },
  q017: {
    title: "SUNFISHGO ONBOARD",
    sector: "SELULER / TEKNOLOGI SDM",
    description: "Pengalaman seluler SDM perusahaan untuk orientasi karyawan baru.",
  },
  q018: {
    title: "SUNFISH GO",
    sector: "SELULER / TEKNOLOGI SDM",
    description: "Aplikasi layanan mandiri karyawan: kehadiran, cuti, dan klaim.",
  },
  q019: {
    title: "STORESHUB",
    sector: "WEB / NIAGA / TEMPLAT",
    description:
      "Platform niaga berbasis templat untuk meluncurkan toko online—pilih templat etalase, sesuaikan, lalu mulai berjualan.",
    summary:
      "Platform niaga web tempat pengguna memilih templat etalase siap pakai dan meluncurkan toko sendiri. Penyiapan toko berbantuan AI dan pembuatan konten direncanakan berikutnya.",
  },
};

export const featuredBlurbId: Record<string, string> = {
  q001: "Platform niaga seluler untuk peritel mandiri.",
  q002: "Komunitas, pembelajaran, dan musik live bagi musisi independen.",
  q003: "Keuangan pribadi, keluarga, dan bisnis dalam satu portal berbasis AI.",
  q004: "Temukan potensi alami melalui DRIVE, NETWORK, dan ACTION.",
  q005: "Eksplorasi LLM, RAG, agen, dan rekayasa berbantuan AI.",
  q006: "Situs elegan untuk destinasi vila di Bali.",
};

export function getProjectCopy(locale: Locale, project: Project): ProjectCopy {
  return locale === "en" ? project : (projectCopyId[project.id] ?? project);
}

export function getFeaturedBlurb(locale: Locale, project: Project): string {
  if (locale === "id" && featuredBlurbId[project.id]) return featuredBlurbId[project.id];
  return project.description.split("—")[0].split(":")[0].trim();
}
