import type { ContactChannel, ContactChannelId } from "../contact";
import { contactChannels, contactCopy } from "../contact";
import type { Locale } from "../../lib/localePreference";

const contactCopyId: typeof contactCopy = {
  eyebrow: "TRANSMISI MASUK",
  index: "/ 06",
  title: "MARI\nTERHUBUNG",
  description:
    "Setiap petualangan hebat dimulai dengan percakapan. Punya ide, peluang, atau proyek menarik? Mari berbincang.",
  ticker: "MENUNGGU SINYAL MASUK",
  channels: {
    eyebrow: "PILIH SALURAN",
    title: "SALURAN KOMUNIKASI",
    intro:
      "Tiga cara menuju ruang ini. Pilih yang paling sesuai dengan percakapan yang ingin dimulai.",
    meta: "RESPON DIBERIKAN MANUAL — TANPA BALASAN OTOMATIS",
  },
  closing: {
    kicker: "SALURAN 06 // TERBUKA",
    title: "SIAP UNTUK PETUALANGAN BERIKUTNYA?",
    quote: "Mari wujudkan ide menarik menjadi sesuatu yang bermakna.",
  },
};

const channelCopyId: Record<
  ContactChannelId,
  Pick<ContactChannel, "title" | "eyebrow" | "state" | "description">
> = {
  email: {
    title: "EMAIL",
    eyebrow: "KIRIM EMAIL",
    state: "LANGSUNG",
    description:
      "Untuk pertanyaan profesional, kolaborasi, dan peluang yang layak direncanakan dengan matang.",
  },
  linkedin: {
    title: "LINKEDIN",
    eyebrow: "TERHUBUNG DI LINKEDIN",
    state: "PROFESIONAL",
    description:
      "Mari terhubung secara profesional — berbincang tentang produk, keahlian frontend, dan petualangan baru.",
  },
  github: {
    title: "GITHUB",
    eyebrow: "JELAJAHI KODE SAYA",
    state: "PUBLIK",
    description: "Temukan proyek, eksperimen, dan karya open-source di balik portofolio ini.",
  },
};

export function getContactCopy(locale: Locale): typeof contactCopy {
  return locale === "en" ? contactCopy : contactCopyId;
}

export function getContactChannel(locale: Locale, channel: ContactChannel): ContactChannel {
  if (locale === "en") return channel;
  return { ...channel, ...channelCopyId[channel.id] };
}

export { contactChannels };
