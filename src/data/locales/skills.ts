import type { SkillClassId } from "../skills";

export interface SkillCopy {
  title: string;
  rank: string;
  description: string;
}

export interface ArtifactCopy {
  description: string;
  name?: string;
}

export interface ResearchCopy {
  title: string;
  descriptionShort: string;
  milestone: string;
}

export const categoryCopyId: Record<SkillClassId, SkillCopy> = {
  frontend: {
    title: "KEAHLIAN FRONTEND",
    rank: "TINGKAT S",
    description:
      "Senjata utama untuk antarmuka produksi, sistem desain, dan pengembangan produk menyeluruh.",
  },
  mobile: {
    title: "PENGEMBANGAN SELULER",
    rank: "TINGKAT A",
    description:
      "Pengalaman native yang telah dirilis — dari prototipe berbasis Expo hingga aplikasi produksi di toko aplikasi.",
  },
  backend: {
    title: "BACKEND & API",
    rank: "TINGKAT A",
    description:
      "API, layanan, dan logika server yang mendukung frontend — dibangun, dirilis, dan dipelihara.",
  },
  database: {
    title: "DATABASE & DATA",
    rank: "TINGKAT B",
    description:
      "Skema relasional, kueri, dan model data yang menjaga produk tetap andal saat menerima beban nyata.",
  },
  tools: {
    title: "PERANGKAT & REKAYASA",
    rank: "TINGKAT A",
    description:
      "Ruang kerja rekayasa: versioning, container, proses build, dan perkakas untuk merilis pekerjaan.",
  },
  exploration: {
    title: "EKSPLORASI",
    rank: "PENJAJAKAN",
    description:
      "Sinyal teknologi masa depan — area riset yang sedang dijajaki, bukan klaim keahlian.",
  },
};

export const artifactCopyId: Record<string, ArtifactCopy> = {
  react: {
    description:
      "Arsitektur komponen untuk antarmuka yang tetap cepat saat berkembang — inti dari setiap proyek web dan seluler dalam perangkat kerja saya.",
  },
  nextjs: {
    description:
      "Framework React produksi untuk produk web dengan routing dan rendering di server.",
  },
  typescript: { description: "Kontrak bertipe yang menjaga integritas antarmuka besar dan API." },
  "react-native-fe": {
    description: "Model komponen bersama untuk merilis aplikasi native iOS dan Android.",
  },
  javascript: { description: "Fondasi runtime bagi setiap antarmuka dalam perangkat kerja saya." },
  html5: { description: "Struktur dokumen semantik dan fondasi halaman yang aksesibel." },
  css3: { description: "Sistem tata letak, animasi, dan gaya responsif." },
  tailwindcss: {
    description: "Gaya utilitas berbasis token yang berkembang bersama sistem desain.",
  },
  "react-native-mb": { description: "Aplikasi native dari fondasi komponen TypeScript bersama." },
  expo: {
    description: "Tooling build terkelola, pratinjau perangkat, dan rilis aplikasi seluler.",
  },
  "expo-router": { description: "Navigasi berbasis file untuk aplikasi Expo produksi." },
  zustand: { description: "State klien yang ringan dan mudah diprediksi untuk alur antar-layar." },
  tamagui: { description: "Primitif UI lintas platform dan sistem tema." },
  nodejs: { description: "Runtime server untuk API, tooling, dan tugas latar belakang." },
  nestjs: { description: "Arsitektur layanan terstruktur dengan injeksi dependensi." },
  php: { description: "Logika server di balik platform web produksi." },
  laravel: { description: "Framework aplikasi berbasis konvensi untuk produk PHP." },
  codeigniter: { description: "Pengembangan PHP ringan untuk layanan yang terfokus." },
  python: { description: "Scripting, otomatisasi, dan pekerjaan layanan terkait data." },
  frappe: { description: "Scaffolding aplikasi bisnis cepat dan modul berbasis REST." },
  "rest-api": {
    description: "Antarmuka HTTP berbasis kontrak yang digunakan klien web dan seluler.",
  },
  mysql: { description: "Penyimpanan relasional untuk data transaksi produk." },
  mariadb: { description: "Penyimpanan kompatibel MySQL untuk deployment produksi." },
  postgresql: {
    description: "Pemodelan relasional, pengindeksan, dan perencanaan kueri saat menerima beban.",
  },
  git: { description: "Branching dan riwayat untuk setiap perubahan yang dirilis." },
  github: { description: "Kolaborasi jarak jauh, review, dan alur kerja rilis." },
  docker: { description: "Lingkungan container konsisten untuk build dan deployment." },
  vscode: { description: "Editor utama untuk mengembangkan stack." },
  "eas-build": {
    description: "Build aplikasi seluler di cloud dan pipeline pengiriman ke toko aplikasi.",
  },
  "ai-coding-tools": { description: "Implementasi, review, dan refactoring dengan bantuan AI." },
  llm: { description: "Perancangan prompt, pola integrasi, dan kompromi model." },
  rag: { description: "Jawaban berbasis pengetahuan produk privat." },
  "vector-search": { description: "Indeks embedding dan pencarian kemiripan." },
  "ai-assisted-dev": { description: "Alur kerja agen untuk implementasi dan verifikasi." },
  "computer-vision": { description: "Sinyal gambar dan integrasi model visi komputer." },
};

export const researchCopyId: Record<string, ResearchCopy> = {
  "ai-engineering": {
    title: "REKAYASA AI",
    descriptionShort: "Integrasi LLM, pipeline RAG, dan pencarian vektor.",
    milestone: "RANGKA UJI EVALUASI RAG",
  },
  "modern-frontend": {
    title: "ARSITEKTUR FRONTEND MODERN",
    descriptionShort: "Island Astro, komponen Preact, dan sistem desain yang skalabel.",
    milestone: "ANGGARAN HIDRASI ISLAND",
  },
  "scalable-apps": {
    title: "PENGEMBANGAN APLIKASI SKALABEL",
    descriptionShort: "Layanan multi-tenant, antrean, dan observabilitas.",
    milestone: "UJI BEBAN LAPISAN API",
  },
};

export const scanStateCopyId: Record<string, string> = {
  react: "PEMINDAIAN MENDALAM SELESAI",
  nextjs: "POHON DITELUSURI",
  expo: "TARGET PENJAJAKAN",
  docker: "BUILD TERVERIFIKASI",
  rag: "SINYAL TERKUNCI",
  typescript: "GRAF TIPE DIPETAKAN",
  postgresql: "SKEMA TERINDEKS",
};

export const scoutingTagCopyId: Record<string, string> = {
  LLM: "LLM",
  RAG: "RAG",
  "VECTOR SEARCH": "PENCARIAN VEKTOR",
  "AI-ASSISTED DEV": "PENGEMBANGAN BERBANTUAN AI",
  "COMPUTER VISION": "VISI KOMPUTER",
};
