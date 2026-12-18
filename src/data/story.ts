export const chapters = [
  {
    id: "home",
    name: { id: "Intro", en: "Intro" },
    title: "Imron Rosdiana",
    body: {
      id: "Saya membangun aplikasi web dan mobile, dari antarmuka hingga integrasi layanan.",
      en: "I build web and mobile apps, from the interface to service integrations.",
    },
  },
  {
    id: "mobile",
    name: { id: "Mobile", en: "Mobile" },
    title: "Alfamind",
    body: {
      id: "Pemilik toko mandiri bisa menjual produk dan layanan digital dari ponsel. Saya mengembangkan aplikasi Android dan mengintegrasikan API.",
      en: "Independent retailers sell products and digital services from their phones. I worked on Android development and API integration.",
    },
    project: "q001",
  },
  {
    id: "web",
    name: { id: "Web", en: "Web" },
    title: "MyInOut",
    body: {
      id: "Portal ini menyatukan keuangan pribadi, keluarga, dan bisnis. Saya berkontribusi sebagai pengembang web. Contoh ilustrasi berikut menunjukkan bagaimana pilihan periode mengubah daftar transaksi.",
      en: "The portal brings personal, family and business finances together. I contributed as a web developer. This example shows how a date filter changes the transaction list.",
    },
    project: "q003",
  },
  {
    id: "backend",
    name: { id: "Backend", en: "Backend" },
    title: "API × Frappe",
    body: {
      id: "Saya menghubungkan aplikasi Alfamind dengan API. Dalam ilustrasi ini, aplikasi meminta katalog. Layanan membaca data dan mengirim daftar produk kembali. Ini contoh alur umum.",
      en: "I integrated the Alfamind app with APIs. In this general example, the app requests a catalogue. A service reads the data and returns a product list.",
    },
    project: "q001",
  },
  {
    id: "ai-lab",
    name: { id: "AI Lab", en: "AI Lab" },
    title: "RAG & coding agents",
    body: {
      id: "Eksperimen pencarian dokumen dan agen pemrograman. Contoh pertanyaan untuk RAG — “Bagaimana cara mencoba lagi?” Jawaban contoh — “Pilih Muat ulang.” Saya bisa memeriksa apakah petunjuk itu tercantum di dokumen sumber.",
      en: "Experiments with document retrieval and coding agents. A sample RAG question is “How do I retry?” A sample answer is “Select Reload.” To evaluate it, check that the source document actually gives that instruction.",
    },
    project: "q005",
  },
  {
    id: "contact",
    name: { id: "Kontak", en: "Contact" },
    title: "",
    body: { id: "Mari bekerja sama.", en: "Let’s work together." },
  },
] as const;
export const layers = [
  {
    node: "Display",
    start: 0.15,
    end: 0.32,
    title: { id: "Layar", en: "Display" },
    body: {
      id: "Di Android, pemilik toko dapat menelusuri katalog. Di sini satu kartu mewakili satu produk.",
      en: "On Android, retailers browse a catalogue. Each card here represents a product.",
    },
  },
  {
    node: "Interface",
    start: 0.32,
    end: 0.49,
    title: { id: "Antarmuka", en: "Interface" },
    body: {
      id: "Saya membangun komponen dengan React Native dan Expo. Kartu yang sama bisa menampilkan produk berbeda.",
      en: "I built components with React Native and Expo. The same card can display different products.",
    },
  },
  {
    node: "Logic",
    start: 0.49,
    end: 0.66,
    title: { id: "Logika", en: "Logic" },
    body: {
      id: "Contoh alur katalog — tampilkan status memuat, lalu daftar produk jika berhasil atau tombol coba lagi jika gagal.",
      en: "Sample catalogue flow — show a loading state, then products on success or a retry button on failure.",
    },
  },
  {
    node: "Integration",
    start: 0.66,
    end: 0.83,
    title: { id: "Integrasi", en: "Integration" },
    body: {
      id: "Aplikasi bertukar data dengan Frappe melalui API. Jika koneksi terputus, misalnya, aplikasi bisa menawarkan pemuatan ulang.",
      en: "The app exchanges data with Frappe via an API. If the connection drops, the app could offer to reload.",
    },
  },
  {
    node: "Backplate",
    start: 0.83,
    end: 0.93,
    title: { id: "Casing", en: "Backplate" },
    body: {
      id: "Komponen, logika, dan integrasi bekerja bersama di balik layar. Lapisan ini metafora perangkat lunak. Layanan berjalan di server.",
      en: "Components, state and integration work together behind the screen. These layers represent software. Services run on a server.",
    },
  },
] as const;

export const example = {
  request: { id: "Permintaan katalog", en: "Catalogue request" },
  response: { id: "Daftar produk", en: "Product list" },
  source: { id: "Panduan katalog", en: "Catalogue guide" },
  passage: {
    id: "Jika koneksi terputus, pilih Muat ulang.",
    en: "If the connection drops, select Reload.",
  },
  answer: { id: "Pilih Muat ulang.", en: "Select Reload." },
  reference: { id: "Contoh sumber", en: "Sample source" },
  contribution: {
    id: "Pengembangan Android, arsitektur antarmuka, integrasi API, dan peningkatan performa aplikasi.",
    en: "Android development, UI architecture, API integration and application performance improvements.",
  },
};
