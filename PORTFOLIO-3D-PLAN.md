# Beyond the Code — Portfolio 3D Imron Rosdiana

Rencana implementasi v1.0 · 18 Desember 2026 · [Situs saat ini](https://imron02.github.io/)

**Stack final** — Vite, React, TypeScript strict, Three.js melalui React Three Fiber, GSAP dan ScrollTrigger. Hasil build statis untuk GitHub Pages. Hapus ketergantungan Astro dan Preact dari hasil migrasi.

## 1. Tujuan dan keputusan desain

Dalam layar pertama, pengunjung dapat mengenali Imron, bidang pekerjaannya, dan cara melihat karya atau mengunduh CV. Saat menggulir, pengunjung mengikuti perjalanan dari meja kerja hingga lapisan aplikasi. Setiap gerakan harus membantu menjelaskan satu keputusan teknis atau kontribusi pada produk.

**Prioritas pertama adalah prototipe ponsel Alfamind yang bisa dibongkar dan dirakit kembali dengan scroll.** Gunakan geometri sederhana sebelum memproduksi model Blender. Uji keterbacaan, perpindahan kamera, dan performa di HP terlebih dahulu.

| Pertahankan | Perbarui |
|---|---|
| Karakter anime berkacamata, meja kerja, pencahayaan cyan dan magenta | Lepaskan bingkai ilustrasi agar ruang kerja menyatu dengan latar |
| Identitas Imron, pengalaman 10+ tahun, proyek dan riwayat kerja | Tampilkan nama sebagai H1 dan gunakan Software Engineer sebagai judul peran yang diusulkan |
| Kontak, CV PDF, ID/EN, video Beyond the Code dan kontrol suara | Sediakan akses langsung dari navigasi. Suara mati saat kunjungan pertama |
| Arsip lengkap yang bisa difilter | Pilih beberapa karya untuk cerita 3D. Sediakan semua karya dalam daftar HTML |

Rencana ini mengacu pada tampilan publik dan mockup konsep Alfamind. Struktur direktori di bawah adalah usulan. Cocokkan dengan isi repo saat mulai. Tampilan belanja pada mockup adalah ilustrasi. Gunakan tangkapan layar yang diizinkan untuk publik atau beri label “Ilustrasi antarmuka”. Jangan mencantumkan angka dampak, kepemilikan fitur, atau teknologi yang belum terkonfirmasi.

## 2. Komposisi layar

- **Desktop ≥ 1024 px** — header tipis berisi monogram IR, nama, navigasi, bahasa dan Unduh CV. Area cerita memakai grid 12 kolom dengan 5 untuk teks dan 7 untuk objek. Sisakan ruang di tepi objek saat seluruh lapisan terbuka. Di bawahnya tampil indikator bab aktif, nomor, ikon, dan judul singkat.
- **Tablet 768–1023 px** — pertahankan dua kolom saat lebar cukup. Beralih ke susunan vertikal saat teks terdesak. Kurangi rotasi dan jarak antarlapisan.
- **HP < 768 px** — nama dan CTA terlihat pada layar pertama. Untuk bab berikutnya letakkan visual sekitar 38–44 svh di atas narasi. Tampilkan nomor bab, nama bab, dan tombol sebelumnya/berikutnya. Pada layar pendek atau zoom tinggi, lepaskan sticky dan biarkan konten mengalir.
- **Warna awal** — latar #070910, judul #F5F7FA, isi #C2CAD6, cyan aktif #54E6ED, magenta pencahayaan #DE57B6. Uji kontras di atas frame paling terang. Hindari efek scanline pada teks.
- **Tipografi** — gunakan sans-serif yang jelas untuk nama dan isi, serif italic untuk subjudul pendek seperti “Di balik layar”, monospace untuk nomor bab. Batasi font dan muat hanya bobot yang dipakai.
- **Fokus** — satu objek utama per bab. Pertahankan cahaya tepi dan bayangan kontak. Letakkan dekorasi lingkaran tipis di belakang objek hanya saat membantu membaca rotasi.

## 3. Storyboard dan navigasi

Gunakan enam bab yang konsisten di desktop dan HP. Kontak menjadi bab keenam sekaligus penutup. Angka berikut adalah titik awal untuk mengatur durasi relatif. Hitung posisi aktual dari batas elemen DOM setelah layout selesai.

| Bab dan hash | Progres | Kamera dan objek | Isi dan tindakan utama |
|---|---|---|---|
| 01 Intro · #home | 0–15% | Kamera membuka ruang kerja dari sudut tiga perempat. Ponsel di depan monitor menyala lalu terangkat | Imron Rosdiana · Software Engineer. “Saya membangun aplikasi web dan mobile, dari antarmuka hingga integrasi layanan.” Lihat proyek dan Unduh CV |
| 02 Mobile · #mobile | 15–42% | Kamera mendekati ponsel. Ponsel berputar lalu lapisannya terpisah sepanjang sumbu lokal | Alfamind. Jelaskan peran di React Native, Expo dan integrasi Frappe. Buka detail Alfamind atau Corom |
| 03 Web · #web | 42–60% | Bidang layar ponsel sejajar dengan monitor. Panel dashboard MyInOut bergerak maju sebagai komponen terpisah | Tunjukkan satu alur dashboard yang boleh dipublikasikan, misalnya filter periode dan pembaruan daftar. Buka studi kasus |
| 04 Backend · #backend | 60–75% | Kamera mengikuti satu jalur dari panel aplikasi menuju API, layanan dan penyimpanan. Respons bergerak kembali | Jelaskan integrasi aplikasi dengan layanan. Bedakan pekerjaan pribadi dari ilustrasi arsitektur umum |
| 05 AI Lab · #ai-lab | 75–90% | Titik data membentuk klaster dokumen. Sorot dokumen yang relevan lalu arahkan ke panel jawaban | Eksperimen RAG dan coding agent. Tampilkan satu contoh masukan, hasil dan cara mengevaluasinya. Tandai status eksperimen |
| 06 Kontak · #contact | 90–100% | Titik menyatu menjadi piksel monitor. Kamera kembali ke meja kerja dan berhenti | “Mari bekerja sama.” Email, LinkedIn, GitHub, CV dan kembali ke awal |

Header menyediakan Profil, Proyek, Keahlian, Karier dan Kontak. Pertahankan #about, #work, #skills, #experience sebagai bagian HTML yang dapat dituju langsung serta #project-q001 dan ID proyek lama lainnya. Letakkan arsip dan profil di bawah cerita dengan akses lompat dari header. Sediakan tautan “Lewati animasi” di awal menuju #work.

Navigasi bab memakai anchor asli. Saat pengguna menggulir biasa, perbarui indikator tanpa menambah entri history di setiap frame. Saat klik, ubah hash, pindahkan fokus ke heading tujuan, dan hormati Back/Forward. Saat membuka hash langsung, tampilkan konten target meski aset belum selesai dimuat. Hindari memutar lima bab lain ketika pengunjung langsung memilih kontak.

## 4. Spesifikasi prototipe Alfamind

Gunakan satu grup ponsel dengan lima bidang fisik sejajar. Bagian elektronik menjadi metafora lapisan software. Jangan menyiratkan bahwa server atau basis data produksi berada di dalam ponsel. Mockup desktop menampilkan layar paling depan di kiri serta casing paling belakang di kanan.

| Progres lokal | Node aktif | Gerakan | Cerita |
|---|---|---|---|
| 0–15% | PhoneRoot | Ponsel utuh menghadap pengunjung, lalu berputar sekitar 30° | Siapa yang menggunakan Alfamind dan masalah yang dibantu |
| 15–32% | Display | Layar produk maju dan tetap mudah dibaca | Pengalaman pengguna pada aplikasi Android |
| 32–49% | Interface | Kaca cyan berisi wireframe komponen muncul | Cara React Native dan Expo dipakai dalam pengembangan |
| 49–66% | Logic | Lapisan tengah menampilkan transisi loading, sukses dan gagal | Contoh pengelolaan state pada satu interaksi |
| 66–83% | Integration | Jalur koneksi menyala dari aplikasi ke layanan | Pertukaran data dengan Frappe dan penanganan kesalahan |
| 83–93% | Backplate | Casing bergeser terakhir. Seluruh lapisan terlihat bersamaan | Ringkasan hubungan antarlapisan dan tautan detail proyek |
| 93–100% | PhoneRoot | Jarak menyusut dan bidang layar mengisi frame untuk transisi Web | Narasi berganti setelah layar sejajar dengan monitor |

Aturan implementasi untuk scene ini:

1. Simpan transform awal setiap node. Hitung setiap posisi dari posisi awal ditambah offset lokal dikali progres terukur. Hindari penambahan posisi berulang tiap frame.
2. Beri setiap lapisan interval buka sendiri. Pertahankan jarak lapisan sebelumnya sampai fase merakit kembali. Sorot hanya satu lapisan aktif dan redupkan sisanya.
3. Ukur bounding box saat terbuka penuh. Atur jarak kamera sesuai rasio layar dan area visual yang tersedia. Uji pada lebar 360 px. Bila tumpang tindih, gunakan jarak lebih pendek dan pisahkan satu lapisan aktif saja.
4. Sediakan lima tombol lapisan dalam HTML. Klik atau Enter mengarahkan scroll ke titik tengah interval terkait. Scroll balik harus mengembalikan pose yang sama tanpa loncatan.
5. Gunakan satu sumber progres untuk objek, indikator, dan teks. Gerak pointer maksimal sekitar 3° pada desktop. Nonaktifkan pada sentuhan dan mode minim gerak.

**Kriteria prototipe lulus** — kelima lapisan dapat dipilih, setiap teks cocok dengan objek aktif, scroll maju/mundur dapat diulang, CTA tetap bisa diklik, dan visual tidak memotong isi di HP. Rekam hasil pada desktop dan satu HP nyata sebelum meningkatkan detail material.

## 5. Arsitektur Vite + React + TypeScript

Gunakan template react-ts untuk fondasi baru atau terapkan konfigurasi setara di repo yang ada. Pakai package manager sesuai lockfile. Contoh di bawah mengasumsikan pnpm dan direktori prototipe baru yang kosong. Jangan menimpa root repo lama dengan scaffolding.

```bash
pnpm create vite portfolio-3d --template react-ts
cd portfolio-3d
pnpm install
pnpm add three @react-three/fiber @react-three/drei gsap @gsap/react
pnpm add -D @types/three vitest @testing-library/react jsdom @playwright/test @axe-core/playwright
```

Periksa kompatibilitas peer dependency React, React DOM dan Fiber sebelum mengunci versi. Aktifkan strict dan noUncheckedIndexedAccess. Gunakan CSS Modules serta CSS custom properties untuk token. Mulai dengan scroll native. Evaluasi Lenis hanya jika pengujian menemukan kebutuhan spesifik.

| Lokasi usulan | Tanggung jawab |
|---|---|
| index.html dan src/main.tsx | Root React, metadata awal, fallback noscript berisi kontak dan CV |
| src/App.tsx | Urutan konten, preferensi bahasa dan mode tampilan |
| src/content/ | Data proyek, profil, pengalaman, keahlian, string ID dan EN |
| src/story/chapters.ts | Urutan enam bab, hash, titik fokus, aset dan teks terkait |
| src/story/progress.ts | Fungsi murni untuk progres lokal, interval aktif dan pose setiap layer |
| src/story/useStoryScroll.ts | ScrollTrigger, pengukuran DOM, refresh dan cleanup |
| src/scene/PortfolioCanvas.tsx | Satu Canvas, kamera, pencahayaan, batas error dan kualitas |
| src/scene/models/ | Workspace, Phone, WebPanels, Services dan AiLab |
| src/ui/ | Header, navigasi bab, tombol lapisan, kontrol gerak, arsip dan studi kasus |
| public/models/ dan public/posters/ | GLB, tekstur terkompresi dan poster alternatif |
| tests/ | Unit test progres, uji navigasi, visual dan aksesibilitas |

### Kontrak data minimum

```ts
type Locale = 'id' | 'en'
type Copy = Record<Locale, string>
type ChapterId = 'home' | 'mobile' | 'web' | 'backend' | 'ai-lab' | 'contact'
type LayerId = 'Display' | 'Interface' | 'Logic' | 'Integration' | 'Backplate'
type ViewMode = 'full' | 'lite' | 'static'

interface Chapter {
  id: ChapterId
  title: Copy
  description: Copy
  poster: string
  projectIds: readonly string[]
}

interface LayerStep {
  node: LayerId
  start: number
  end: number
  title: Copy
  explanation: Copy
}

interface Project {
  id: string
  title: string
  categories: readonly string[]
  summary: Copy
  contribution: Copy
  technologies: readonly string[]
  publicUrl?: string
  image?: string
}
```

Validasi ID unik, seluruh terjemahan, urutan interval, node GLB wajib, dan referensi projectIds pada build. Proyek tanpa URL publik tetap memiliki detail internal. Hilangkan tautan example.com untuk IDTalent, Flutter Asia, SunFishGo Onboard, dan SunFish Go.

### Siklus render

- Render teks, poster, tombol dan tautan terlebih dahulu. Muat Canvas lewat dynamic import setelah konten awal tampil. Jangan menunggu unduhan seluruh model untuk membuka halaman.
- Gunakan satu Canvas sticky untuk seluruh cerita. Biarkan elemen narasi HTML menentukan panjang scroll. Gunakan pointer-events none pada kanvas dekoratif dan aria-hidden agar pembaca layar membaca narasi HTML.
- ScrollTrigger menulis progres ke ref. Fiber membaca ref untuk memperbarui pose. React state hanya berubah saat bab, lapisan, bahasa atau preferensi berubah. Hindari dua animasi yang menulis properti kamera yang sama.
- Gunakan render sesuai kebutuhan dengan invalidate saat progres atau aset berubah. Jika ada gerakan idle, batasi durasi dan hentikan saat tab tersembunyi. Bersihkan listener, trigger dan resource milik scene ketika dilepas. Uji mount ulang dalam StrictMode.
- Lakukan pengukuran ulang saat font siap, bahasa berubah, layar diputar atau ukuran container berubah. Pertahankan posisi bab aktif. Tangani kegagalan model dan WebGL context loss dengan poster tanpa menghilangkan narasi.

## 6. Produksi aset

| Aset | Versi prototipe | Versi akhir |
|---|---|---|
| workspace.glb | Meja, monitor dan dudukan berbentuk geometri dasar | Ruang kerja dengan pencahayaan baked dan monitor terpisah |
| engineer.glb | Siluet geometris sementara untuk mengatur kamera | Karakter anime orisinal berkacamata, pose duduk, animasi kedip dan mengetik halus |
| phone.glb | Lima rounded box dan tekstur contoh | Lima node bernama sesuai kontrak, tepi bevel, kaca dan casing metal |
| WebPanels | Bidang bertekstur dummy | Cuplikan dashboard yang sudah disamarkan dan panel UI terpisah |
| Services dan AiLab | Garis, titik, dan blok sederhana | Instancing dan kurva animasi dengan jumlah objek sesuai kualitas perangkat |
| Poster enam bab | Render dari kamera prototipe | AVIF atau WebP untuk desktop dan HP dengan rasio yang sesuai |

Simpan file Blender sumber di luar direktori publik. Tetapkan satu skala, sumbu lokal, pivot dan orientasi yang konsisten. Terapkan transform sebelum ekspor. Pertahankan nama node ketika mengompresi mesh. Verifikasi tekstur, transparansi, urutan render dan material setelah ekspor. Catat sumber, izin pakai, dan ukuran setiap aset. Hindari data pengguna nyata, token serta dashboard internal pada tekstur.

## 7. Performa dan aksesibilitas

Angka berikut adalah target pengujian awal. Belum ada pengukuran build baru.

| Aspek | Target |
|---|---|
| Transfer awal HTML, CSS, JS inti, font dan poster sebelum 3D | ≤ 700 KB terkompresi |
| Transfer tambahan hingga bab 3D pertama siap, termasuk runtime dan model | ≤ 3 MB mode lite, ≤ 6 MB desktop |
| Frame rate selama scroll aktif | ≥ 30 FPS di HP kelas menengah dan mendekati 60 FPS di desktop acuan |
| Pengalaman pengguna | LCP ≤ 2,5 detik, CLS ≤ 0,1, INP ≤ 200 ms bila tersedia data lapangan |
| Aksesibilitas | Seluruh tindakan dapat dijangkau keyboard, fokus terlihat, target sentuh minimal 44 × 44 px |

- **Full** — batasi DPR awal 1,5. Gunakan material detail dan bayangan secukupnya. Prefetch hanya bab berikutnya setelah bab aktif siap.
- **Lite** — mulai dari DPR 1, tekstur maksimal 1024 px, bayangan baked, jumlah partikel berkurang, tanpa bloom. Turunkan kualitas bila waktu frame terus melebihi anggaran saat bergerak.
- **Static** — untuk prefers-reduced-motion, penghemat data bila terdeteksi, kegagalan WebGL, atau pilihan pengguna. Gunakan poster dan uraian lapisan melalui accordion HTML. Jangan unduh runtime 3D ketika mode ini sudah dipilih sejak awal.
- Sediakan pilihan “Animasi 3D” dan “Tampilan ringan” yang bisa diubah kapan saja. Simpan preferensi secara lokal. Pertahankan bahasa dan posisi baca saat berpindah.
- Uji zoom 200%, navigasi keyboard, pembaca layar, rotasi HP, jaringan lambat, model gagal dimuat dan video tanpa autoplay. Sediakan transkrip atau caption video.

## 8. Urutan pengerjaan dan syarat selesai

### P0 — Audit dan migrasi konten

- [ ] Inventarisasi repo, lockfile, pipeline Pages, tautan, CV, video, bahasa dan data proyek. Simpan baseline screenshot dan ukuran transfer.
- [ ] Buat cabang kerja. Pertahankan referensi commit versi lama untuk rollback.
- [ ] Cocokkan 19 proyek serta tujuh peran dari situs publik dengan data repo terkini. Catat perbedaan. Periksa kategori dan tautan placeholder.
- [ ] Pindahkan data terverifikasi ke modul TypeScript. Uji kelengkapan ID dan EN.

**Lulus ketika** setiap item lama memiliki tujuan yang jelas dan daftar hash lama dapat diuji otomatis.

### P1 — Fondasi Vite dan versi HTML

- [ ] Konfigurasi Vite, React, TypeScript strict, lint, test, build dan preview.
- [ ] Bangun header, enam bab dengan poster, profil, arsip proyek, filter, keahlian, karier dan kontak. Hubungkan CV dan showreel.
- [ ] Implementasikan deep link, pergantian bahasa, skip link dan mode statis.

**Lulus ketika** seluruh isi inti dapat dibaca tanpa WebGL dan semua tautan internal berfungsi setelah refresh.

### P2 — Prototipe Alfamind

- [ ] Buat satu Canvas dengan ponsel geometri sederhana dan lima node. Implementasikan progres lokal, tombol lapisan dan scroll balik.
- [ ] Tambahkan mode lite dan fallback. Ukur waktu frame serta ukuran transfer pada HP dan desktop.
- [ ] Bandingkan frame ponsel terbuka penuh dengan mockup. Periksa jarak, orientasi, ruang untuk teks dan keterbacaan.

**Lulus ketika** kriteria prototipe di bagian 4 terpenuhi. Jika performa kurang, sederhanakan material dan jarak kamera sebelum menambah model.

### P3 — Perjalanan enam bab

- [ ] Hubungkan ruang kerja, ponsel, panel web, layanan, AI Lab dan kontak memakai satu kamera.
- [ ] Uji setiap transisi dari dua arah, klik langsung ke bab jauh, Back/Forward, resize dan perubahan bahasa.
- [ ] Tampilkan narasi studi kasus berurutan dari masalah, peran, keputusan teknis hingga hasil yang terverifikasi.

**Lulus ketika** semua bab bisa dituju langsung dan posisi akhir konsisten dari arah mana pun.

### P4 — Aset dan penyempurnaan

- [ ] Ganti geometri sementara dengan GLB tervalidasi dan tekstur publik. Buat poster dari pose final.
- [ ] Selaraskan pencahayaan, fokus, font dan audio. Hapus dekorasi yang menutupi narasi.
- [ ] Profilkan GPU, jaringan dan memori. Ulangi perjalanan tiga kali untuk mengecek pertumbuhan resource.

**Lulus ketika** tidak ada aset sementara tanpa label, tidak ada kebocoran resource yang terus bertambah, dan target performa dipenuhi atau deviasinya didokumentasikan.

### P5 — QA dan persiapan rilis

- [ ] Uji fungsi progres di awal, akhir, setiap batas interval, nilai di luar rentang dan urutan scroll terbalik.
- [ ] Jalankan Playwright pada 360×800, 390×844, 768×1024, 1366×768 dan 1440×900. Ambil screenshot tiap bab serta kelima lapisan.
- [ ] Uji Chrome Android dan Safari iOS pada perangkat nyata jika tersedia. Bedakan hasil emulator dan perangkat fisik dalam laporan.
- [ ] Uji CV, tautan kontak, filter, detail proyek, showreel, EN/ID, deep link lama, fallback model 404 dan reduced motion. Jalankan axe serta pemeriksaan keyboard manual.
- [ ] Verifikasi title, description, canonical, Open Graph, favicon, robots, sitemap dan fallback noscript. Bila isi proyek perlu terindeks sebagai HTML, tambahkan prerender saat build Vite.
- [ ] Pastikan build akhir tidak memakai Astro atau Preact. Hapus konfigurasi lama yang sudah tidak diperlukan setelah paritas teruji.

**Lulus ketika** typecheck, lint, unit test, build dan pengujian end-to-end lolos. Laporkan pengujian yang belum bisa dilakukan secara eksplisit.

## 9. GitHub Pages dan rollback

Untuk domain imron02.github.io gunakan base / selama repo tetap berada di root domain. Gunakan URL aset yang mengikuti base jika preview memakai subpath. Pertahankan hash untuk navigasi statis. Konfigurasikan script typecheck, lint, test, build dan test:e2e. Jalankan pengujian browser terhadap hasil build melalui server preview.

Pipeline yang diusulkan menjalankan instalasi dengan lockfile beku, validasi data, typecheck, lint, unit test, build, lalu E2E. Simpan dist sebagai artefak. Pisahkan job publikasi dari validasi. Setelah rilis disetujui, cek halaman utama, #project-q001, #contact, CV, model, decoder dan poster pada URL publik. Jika ada regresi besar, publikasikan kembali artefak stabil atau build dari commit baseline.

## 10. Instruksi siap pakai untuk coding agent

> Baca dokumen ini dan aturan repo. Kerjakan P0 sampai P2 terlebih dahulu menggunakan Vite, React dan TypeScript strict. Pertahankan konten serta deep link lama. Buat versi HTML lengkap dan prototipe Alfamind lima lapisan yang dapat diuji melalui scroll, keyboard dan tombol. Gunakan aset sementara yang diberi label jika model produksi belum tersedia. Setelah prototipe memenuhi kriteria, lanjutkan P3 sampai P5 sesuai dependensi. Catat hasil per fase, file yang berubah, perintah verifikasi, ukuran transfer, bukti visual, perangkat uji dan kekurangan yang tersisa. Jangan mengklaim hasil tes yang belum dijalankan. Siapkan build untuk ditinjau tanpa mengubah situs live.
