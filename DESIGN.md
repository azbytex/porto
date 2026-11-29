# DESIGN.md v5 — Portofolio Azka Marta Viqar

Skill: no-slop-design · Mode Standard · Hanya dokumen desain
Bahasa: **Indonesia** (`<html lang="id">`) · Register: **R3 Expressive di gerak, R2 di tata letak** · Interaksi: **I3**

## Apa yang berubah dari v4

| Permintaan | Di v5 |
|---|---|
| Tetap simpel, tapi animasi penuh dan halus | Tata letak tetap 4 bagian dan ringan. Gerak naik jadi 12 (bagian 4), semuanya halus, adaptif, dan masing-masing punya tugas |
| Partikel sedikit | Satu kanvas, **24–40 titik kecil** di Pembuka. Bukan jaring/garis penghubung. Bereaksi pada kursor dan pada pilihan kebutuhan (bagian 4.2) |
| Palet hitam, abu, putih | Palet monokrom 13 langkah, gelap default + terang sendiri. **Tanpa hue sama sekali.** Satu bagian membalik jadi putih lewat "tirai" yang terhubung gulir (bagian 5) |

**Catatan jujur dua aturan skill yang dilanggar atas permintaan Anda** (brief beats skill):
1. *Aksen dari hue merek*: tidak ada hue lagi. Identitas dibawa oleh tipografi, kontras, dan gerak. Konsekuensi: status galat/sukses tidak boleh bergantung warna, selalu ikon + teks.
2. *Partikel dekoratif*: biasanya tanda slop. Di sini dibatasi: jumlah kecil, tanpa garis jaring, dan punya tugas (merespons interaksi). Dimatikan di tingkat `lite` dan `none`.

---

## 1. Dibuang dari kode lama & bug yang harus diperbaiki

**Dibuang:** gradient teks, glow + grid latar, spotlight kartu, bento, kartu kode palsu `portfolio.config.ts`, pill status berdenyut, tiga CTA setara, modal, Palet Perintah Ctrl+K, Inter default, aksen emerald/sky/amber.

**Bug (di luar gaya):**
1. Formulir menampilkan **sukses palsu** saat respons 404 → harus galat + `mailto:`.
2. Kartu proyek `role="button"` berisi tautan (interaktif bersarang).
3. Modal tanpa jebakan fokus.
4. Copy membocorkan implementasi ("endpoint Vercel", "Mode preview lokal").
5. Angka rekaan di `ProjectPreview` ("96/100", "11.4 KB", "24ms") tampil sebagai fakta.
6. `index.html` tanpa `og:image`/`theme-color`; `/favicon.svg` tidak ada di unggahan.

`data/portfolio.ts` tidak diunggah, jadi tidak diaudit.

---

## 2. Brief singkat

- **Pengguna:** rekruter/dosen/tech lead (magang Software Engineering), klien freelance; kemungkinan besar dari ponsel, 30–90 detik.
- **Tugas utama:** "Apakah Azka cocok untuk kebutuhan *saya*? Kalau ya, hubungi dengan pesan yang sudah terisi."
- **Diingat:** hitam-putih yang presisi, bergerak halus, bukti yang bisa dibuka.
- **Anti-atribut:** ramai, berwarna-warni, jargon, "terminal hacker".
- **Selesai bila:** tombol kontak ≤ 2 ketukan dari layar pertama; AA; tanpa gulir horizontal 320–2560 px; terbaca tanpa JS; ≥ 55 fps ponsel menengah.

**Riset pasar:** jaringan mati, pengukuran pembanding **tidak dijalankan**. Dugaan: portofolio gelap umumnya memakai zinc + aksen neon + kartu; celahnya monokrom yang dirancang ketat. **[belum diverifikasi]**

**Referensi:** (1) papan departure KRL/bandara: teks putih di hitam, satu info per baris (lokal, non-UI); (2) cetakan sablon satu warna di kaus distro Bandung (lokal, non-UI); (3) foto hitam-putih film analog: skala abu-abu bertingkat, bukan hanya hitam dan putih (non-UI); (4) halaman buku catatan teknis: garis tipis, kolom tanggal kiri (non-UI); (5) dokumentasi Stripe: contoh berjalan di samping penjelasan (UI, global). Tanpa Dribbble/Behance.

---

## 3. Struktur halaman (4 bagian)

| # | Bagian | Bidang | Isi |
|---|---|---|---|
| 1 | Pembuka | Hitam | Nama, pitch, pemilih kebutuhan, partikel |
| 2 | Proyek | **Putih** (tirai) | Daftar proyek bergaris; urutan berubah sesuai pilihan |
| 3 | Jejak | Hitam (tirai kembali) | Pengalaman & pendidikan |
| 4 | Kontak | Hitam | Formulir + email + tautan |

Tidak ada bagian Tentang terpisah (profil 2 kalimat di bawah pitch). Tech stack tidak berupa dinding chip; satu kalimat di dalam tiap proyek.

### 3.1 Pembuka
- Nama dua baris (`Azka Marta` / `Viqar`), `clamp(44px, 9vw, 104px)`, berat 500, pelacakan −0.03em, huruf kecil-kapital biasa. Warna `text` (bukan putih murni).
- Pitch satu kalimat `[diisi Anda]`, maks. 2 baris, warna `text.secondary`.
- Pemilih kebutuhan: label kecil "Saya mencari…" + segmen `Magang Frontend` · `Magang Backend` · `Magang Fullstack` · `Proyek web`.
- Tinggi ≈ 80svh. Partikel di belakang teks, tidak pernah menutupi kontrol.

### 3.2 Interaksi utama
Pilih satu kebutuhan → **dua proyek paling relevan naik ke atas daftar** (animasi pergeseran), diberi penanda "Relevan untuk Anda"; di bawah pemilih muncul satu kalimat bukti `[diisi Anda]`. Tombol `Tulis pesan untuk peran ini` menggulir ke Kontak; pesan terisi templat yang bisa disunting.
- Tanpa JS: empat paragraf statis + `mailto:` bersubjek sesuai.
- `aria-live="polite"` mengumumkan hasil; panah keyboard mengganti pilihan; fokus tidak berpindah otomatis.
- Pemetaan kebutuhan → proyek **harus dari Anda**.

### 3.3 Proyek
Baris: nomor · judul · kategori · tahun · panah. Ketuk membuka `<details>` di tempat: Masalah → Pendekatan → Sorotan teknis → Teknologi (satu kalimat) → Repo/Demo (di luar `summary`). Di dalamnya satu specimen kecil (≤ 160 px) berbahasa abu-abu: batang respons, status tugas, komponen sungguhan, keluaran terminal. Bila bukan data nyata → label **"contoh"**. Angka `11.4 KB`, `96/100`, `24ms` dihapus kecuali Anda ukur.

### 3.4 Jejak & Kontak
- **Jejak:** periode (mono, muted) kiri, peran + organisasi + satu kalimat kanan; garis tipis pemisah. Ponsel: periode di atas isi.
- **Kontak:** nama, email, pesan (≥ 10 karakter). Sukses **hanya** bila server 2xx; 404/jaringan = galat "Pesan belum terkirim. Tulis langsung ke [email]." + `mailto:` berisi pesan. GitHub/LinkedIn sebagai teks (`github.com/[username]`).

### 3.5 Navigasi & footer
Bar atas: merek kecil, 3 tautan dengan indikator meluncur, pengalih tema; tanpa blur; bar menyembunyikan diri saat gulir turun dan muncul saat naik. Ponsel: ikon menu ↔ X. Footer satu baris: `© [tahun] Azka Marta Viqar` + pemilih gerak (`Penuh / Ringan / Mati`).

---

## 4. Gerak (penuh, halus, bertugas)

### 4.1 Dua belas gerak

| ID | Gerak | Tugas | Teknik |
|---|---|---|---|
| M1 | Nama naik per baris dari topeng | Mengarahkan bacaan pertama | `translateY(100%→0)`, 700 ms, jeda 90 ms |
| M2 | **Partikel** melayang pelan (lihat 4.2) | Menghidupkan latar, merespons interaksi | satu `<canvas>`, satu rAF |
| M3 | Indikator segmen meluncur dan melebar mengikuti label | Pilihan aktif | layout spring `snappy` |
| M4 | **Daftar proyek berpindah urutan** | Menghubungkan pilihan dengan bukti | layout animation (FLIP) 450 ms |
| M5 | **Tirai putih**: bagian Proyek menutup bagian hitam dari bawah, lalu Jejak membalik | Satu lembar yang berganti, tanpa warna lain | `clip-path: inset()` terhubung gulir (lihat 5.3) |
| M6 | Judul bagian muncul per kata dari topeng | Ritme baca | `translateY` + stagger 60 ms |
| M7 | Garis pemisah **tergambar** dari kiri ke kanan saat terlihat | Struktur tanpa kartu | `scaleX 0→1`, 600 ms, sekali |
| M8 | Baris proyek terbuka, panah berputar, specimen tergambar | Detail tanpa kehilangan konteks | `grid-template-rows 0fr→1fr` 260 ms; `stroke-dashoffset` |
| M9 | Tombol primer magnetik (≤ 8 px) | Umpan balik pointer | pegas `soft`, hanya `pointer: fine` |
| M10 | Nav: indikator meluncur; ikon menu ↔ X; bar hilang/muncul saat gulir | Orientasi | layout spring; dua garis SVG diputar; `translateY` |
| M11 | Tombol kirim: label → spinner → centang digambar | Mengonfirmasi hasil | `opacity`/`transform`, `stroke-dashoffset` |
| M12 | Ganti tema: pergantian melingkar dari tombol | Konfirmasi | View Transitions + `clip-path: circle()`; cadangan transisi warna 200 ms |

Tidak ada kursor kustom, paralaks berlebihan, atau animasi masuk generik "fade-up di semua elemen".

### 4.2 Partikel (dibatasi)
- **Jumlah:** 40 (desktop `full`), 24 (ponsel `full`), 0 (`lite`/`none`).
- **Rupa:** titik 1–2 px, `text` dengan alfa 10–35%, tanpa `shadowBlur`, tanpa garis penghubung, tanpa gradien.
- **Perilaku:** melayang naik pelan (kecepatan 6–14 px/s, sedikit derau); menjauh halus dari kursor dalam radius 120 px (pointer halus). Di sentuh: bergeser sesuai kecepatan gulir (jarak kecil, kembali pelan).
- **Merespons interaksi:** saat pengunjung memilih kebutuhan, titik di dekat segmen terpilih mengalir ke arahnya lalu dilepas selama ≈ 1.2 s. Ini tugas partikel: menghubungkan pilihan dengan tempat hasilnya.
- **Biaya:** kanvas tunggal, DPR dibatasi 2, `arc` dikelompokkan dalam satu `beginPath`; target < 1 ms per bingkai. Dijeda saat di luar layar (`IntersectionObserver`), tab tersembunyi, atau `lite`. Menutup di bawah bagian Pembuka (tidak berjalan di bagian lain).
- Kanvas `aria-hidden="true"`, `pointer-events: none`.

### 4.3 Aturan agar tetap smooth
- Hanya `transform`, `opacity`, `clip-path`. Tanpa `box-shadow`/`blur`/`width`/`height` animasi.
- Satu pustaka gerak (`motion`, `LazyMotion`), `scroll()` memakai ScrollTimeline asli bila ada. **[belum diverifikasi]** dukungan dan ukuran bundel.
- **Tanpa pembajakan gulir** (tidak ada `preventDefault` pada wheel/touch).
- ≤ 10 elemen beranimasi serentak (di luar partikel); `will-change` hanya saat bergerak; CLS = 0; nama sudah terlihat di HTML pertama.
- Input baru memotong animasi berjalan dan melompat ke keadaan akhir.

### 4.4 Menyesuaikan perangkat (tiga tingkat)
`data-motion="full|lite|none"` pada `<html>`, ditetapkan sebelum cat pertama.

| Tingkat | Kapan | Perilaku |
|---|---|---|
| `none` | `prefers-reduced-motion: reduce` | Semua instan/crossfade 120 ms; tanpa partikel; tirai berubah menjadi pergantian bagian biasa |
| `lite` | Save-Data, memori ≤ 2 GB, CPU ≤ 4 inti, atau 20 bingkai awal rata-rata > 24 ms | Tanpa partikel, tanpa M9; M4, M5, M8 jadi pergantian sederhana; reveal sekali jalan tanpa pecah kata |
| `full` | Selain itu | Semua M1–M12 |

Penurunan otomatis bila terdeteksi bingkai panjang berulang saat gulir; pengguna dapat memilih manual di footer.

### 4.5 Token gerak
`ease.standard` `cubic-bezier(0.2, 0, 0, 1)` · `ease.out` `cubic-bezier(0.16, 1, 0.3, 1)` · `spring.snappy` (stiffness 420, damping 34) · `spring.soft` (stiffness 180, damping 24) · durasi 120 / 260 / 450 / 700 ms · stagger 60–90 ms (maks. 600 ms per kelompok).

---

## 5. Warna: hitam, abu, putih

### 5.1 Skala abu 13 langkah (netral murni, tanpa hue)

| Langkah | Nilai | Pemakaian |
|---|---|---|
| g0 | `#0A0A0A` | Kanvas gelap |
| g1 | `#111111` | Permukaan gelap; teks utama terang |
| g2 | `#181818` | Permukaan terangkat gelap |
| g3 | `#202020` | Hover permukaan gelap |
| g4 | `#2A2A2A` | Garis gelap (dekoratif) |
| g5 | `#3A3A3A` | Garis tebal dekoratif gelap |
| g6 | `#666666` | Garis kontrol gelap; teks muted terang |
| g7 | `#858585` | Garis kontrol terang |
| g8 | `#8F8F8F` | Teks muted gelap |
| g9 | `#B8B8B8` | Teks sekunder gelap |
| g10 | `#D4D4D4` | Garis terang dekoratif (tertua) |
| g11 | `#EDEDED` | Teks utama gelap |
| g12 | `#FAFAFA` | Kanvas terang |
| Putih | `#FFFFFF` | **Jarang**: hover tombol primer, kartu terangkat di terang |

Tanpa gradien, tanpa bayangan berwarna. Hairline gelap = putih alfa 8% (≈ `#1D1D1D` di atas g0); hairline terang = hitam alfa 10%. Kedalaman dibuat dari **tangga kecerahan** (g0 → g1 → g2 → g3), bukan dari bayangan.
Putih murni dan hitam murni tidak dipakai untuk teks panjang agar mata tidak lelah; teks utama gelap `#EDEDED`, teks utama terang `#111111`.

### 5.2 Peran

| Peran | Gelap (default) | Terang |
|---|---|---|
| `bg` | `#0A0A0A` | `#FAFAFA` |
| `surface` | `#111111` | `#F0F0F0` |
| `surface.raised` | `#181818` | `#FFFFFF` |
| `surface.hover` | `#202020` | `#E8E8E8` |
| `text` | `#EDEDED` | `#111111` |
| `text.secondary` | `#B8B8B8` | `#4D4D4D` |
| `text.muted` | `#8F8F8F` | `#666666` |
| `line` (dekoratif) | `#2A2A2A` | `#E0E0E0` |
| `line.strong` (kontrol) | `#666666` | `#858585` |
| `action` (tombol primer) | `#F2F2F2` | `#111111` |
| `on-action` | `#0A0A0A` | `#FAFAFA` |
| `focus.ring` | `#EDEDED` | `#111111` |
| `particle` | `#EDEDED` alfa 10–35% | tidak dipakai (partikel hanya di bagian gelap) |

Palet terang adalah rancangan sendiri, bukan inversi otomatis. **Bagian Proyek selalu memakai token terang** (`data-surface="paper"`) di dalam halaman gelap; itu momen "putih" halaman.

### 5.3 Tirai (M5)
Alih-alih menginterpolasi warna latar (yang melewati abu-abu menengah dengan kontras buruk), bagian putih **menutup** bagian hitam lewat `clip-path: inset(100% 0 0 0) → inset(0)` terhubung gulir (± 60 vh). Di tiap sisi tirai, teks tetap berwarna tetap sehingga **tidak ada momen teks di atas latar abu-abu menengah**. Tepi tirai memakai garis tipis g4. Pada `lite`: pergantian bagian langsung tanpa animasi.

### 5.4 Kontras (dihitung dengan rumus WCAG 2.x di sesi ini)

| Pasangan | Rasio |
|---|---|
| Gelap: `text` `#EDEDED` di `bg` `#0A0A0A` | 16.91 |
| Gelap: `text.secondary` `#B8B8B8` di `bg` | 9.98 |
| Gelap: `text.muted` `#8F8F8F` di `bg` / `surface` `#111111` / `raised` `#181818` | 6.12 / 5.84 / 5.49 |
| Gelap: `line.strong` `#666666` di `bg` (non-teks) | 3.45 |
| Gelap: `on-action` `#0A0A0A` di `action` `#F2F2F2` | 17.68 (hover putih 19.80) |
| Terang: `text` `#111111` di `bg` `#FAFAFA` | 18.09 |
| Terang: `text.secondary` `#4D4D4D` di `bg` | 8.10 |
| Terang: `text.muted` `#666666` di `bg` / `surface` `#F0F0F0` / putih | 5.50 / 5.04 / 5.74 |
| Terang: `line.strong` `#858585` di `bg` (non-teks) | 3.54 |
| Terang: `on-action` `#FAFAFA` di `action` `#111111` | 18.09 |

Semua teks lulus AA (≥ 4.5). Garis dekoratif (`line`) tidak menjadi pembawa makna tunggal. Pasangan paling tipis: `text.muted` terang di `surface` (5.04), jangan dikecilkan atau ditransparankan.
Nilai hex perlu dicek di layar nyata, terutama di layar OLED. **[belum diverifikasi]**

### 5.5 Keindahan tanpa warna (cara kerjanya)
1. **Hierarki lewat tiga abu teks** (`text` → `secondary` → `muted`) dan bobot huruf, bukan lewat warna.
2. **Tangga permukaan** g0–g3 untuk kedalaman, tanpa bayangan.
3. **Satu momen putih** (tirai) agar halaman tidak monoton; hitam ke putih terjadi sekali di tengah, dan kembali sekali.
4. **Garis tergambar** (M7) sebagai "dekorasi" yang bermakna.
5. **Status tanpa warna:** galat = ikon segitiga + teks "Galat:" + garis bawah tebal 2 px; sukses = ikon centang + teks; pilihan = isi tombol terbalik (putih di hitam) + centang. Tidak ada merah/hijau.

---

## 6. Tipografi dan ukuran

| Peran | Keluarga | Catatan |
|---|---|---|
| Semua teks | **Plus Jakarta Sans** 300 / 400 / 500 / 600 | Dirancang di Jakarta; terbaca di layar kecil. Umum dipakai, maka bobot dan pelacakan diatur sengaja (judul 500 dengan pelacakan −0.03em, isi 400) |
| Data/kode | **JetBrains Mono** 400 | Hanya tahun, URL, keluaran terminal |

**[belum diverifikasi]** cakupan glyph dan tampilan di Android; cadangan `system-ui`. `font-display: swap`, subset Latin.

| Token | Ukuran | Tinggi baris | Pelacakan |
|---|---|---|---|
| `display` (nama) | `clamp(44px, 9vw, 104px)` | 1.0 | −0.03em |
| `h2` | `clamp(26px, 3.4vw, 40px)` | 1.12 | −0.025em |
| `h3` | 18–20 px | 1.3 | −0.01em |
| `body` | 16 px | 1.6 | 0 |
| `small` | 14 px | 1.5 | 0 |
| `mono` | 13 px | 1.5 | 0 |

Semua dalam `rem`; baris isi maks. 60ch; input ≥ 16 px.
**Bentuk & jarak:** kontainer 1040 px; gutter 20 px (ponsel) / 32 px (desktop); satuan 4 px (4 · 8 · 12 · 16 · 24 · 40 · 64 · 96); radius kontrol 10 px, panel 14 px; tinggi kontrol 44 px; tanpa bayangan.

---

## 7. Responsif

| Lebar | Perilaku |
|---|---|
| **< 640** (min. 320) | Satu kolom. Pemilih kebutuhan **daftar vertikal 4 pilihan** (tinggi 48). Partikel 24 titik. Periode Jejak di atas isi. Aksi Kontak menumpuk, primer paling atas. Menu ikon ↔ X. Tirai tetap, tinggi gulir ≈ 50 vh |
| **640–1023** | Satu kolom 640 px; pemilih 2×2; Jejak dua kolom 1:3; partikel 32 |
| **≥ 1024** | Kontainer 1040 px; pemilih satu baris; nav tautan inline; partikel 40 |

- Nama dibatasi `min(9vw, 104px)` dan `min(…, 24svh)` untuk lanskap pendek.
- Pakai `svh`/`dvh`; `env(safe-area-inset-*)` pada nav dan Kontak.
- Hover hanya tambahan; sentuh tidak boleh bergantung padanya. Target ≥ 44×44 px, jarak ≥ 8 px.
- Container query pada baris proyek terbuka (specimen menumpuk di bawah teks bila wadah < 480 px).
- Tanpa gulir horizontal 320–2560 px; keluaran terminal menggulir di wadahnya sendiri.
- Form: `autocomplete`, `inputmode="email"`, `enterkeyhint="send"`; galat per kolom (`aria-describedby`).
- Tema: `prefers-color-scheme` + pengalih manual; `<meta name="color-scheme" content="dark light">` dan dua `theme-color` (`#0A0A0A`, `#FAFAFA`).
- **Matriks uji (belum dijalankan):** 320×568 · 390×844 · 412×915 · 768×1024 · 1024×768 · 1440×900 · 1920×1080 · lanskap 844×390 · zoom 200% · teks 150% · reduced-motion · Save-Data · tanpa JS · gelap/terang · iOS Safari, Chrome Android, Firefox, Chrome/Safari desktop.

---

## 8. Komponen & copy

| Komponen | Default | Hover | Fokus | Aktif | Nonaktif/Galat |
|---|---|---|---|---|---|
| Tombol primer | `action` + `on-action` | putih murni; tarik magnetik | cincin 2 px `focus.ring`, offset 2 px | `scale(0.98)` | "Mengirim…" + spinner (M11) |
| Tombol teks | `text`, garis bawah | garis bawah tebal | cincin sama | n/a | n/a |
| Segmen | garis `line.strong` | `surface.hover` | cincin | indikator terisi (M3) + centang | n/a |
| Baris proyek | judul + kategori | `surface.hover` | cincin | terbuka (M8) | n/a |
| Input | garis `line.strong` | garis `text.muted` | cincin | n/a | ikon ⚠ + teks "Galat:" + garis bawah 2 px |

Elemen asli lebih dulu (`<details>`, radio, `<button>`, `<a>`).
**Copy:** Indonesia, nada "saya", kalimat pendek, tombol = kata kerja + objek (`Tulis pesan`, `Salin email`). Dilarang: inovatif, solusi, passionate, terdepan, seamless. Buang frasa yang menjelaskan UI atau membocorkan implementasi.

---

## 9. Aksesibilitas (lantai)

AA di semua pasangan (5.4); fokus selalu terlihat; hasil interaksi di `aria-live`; status tidak bergantung warna (5.5); `prefers-reduced-motion` → `none` (tanpa partikel, tanpa tirai animasi); tanpa kedipan > 3 kali/detik; zoom 200% tanpa pemotongan; terbaca penuh tanpa JS; urutan DOM = urutan visual; partikel `aria-hidden`.

---

## 10. Yang harus Anda pasok / usulan

**Dipasok Anda:** kalimat pitch + profil 2 kalimat; pemetaan kebutuhan → proyek dan kalimat buktinya; hasil nyata tiap proyek; pengalaman & pendidikan; email, GitHub, LinkedIn; opsional `og:image` 1200×630 (hitam-putih).
**Usulan (ditandai `data-nsd-proposed` dan kata "usulan" di halaman sampai disetujui):** "Biasanya membalas dalam 1×24 jam"; status "Mencari magang mulai …"; segmen "Proyek web"; penghapusan Ctrl+K; pemilih gerak di footer.

---

## 11. Review of record

1. **Skrip pemeriksa** (`slop_lint.py`, `shoot.py`, `contrast.py`, `crit_board.py`) tidak ada di lingkungan ini: tidak ada render, tidak ada skor kualitas. **[belum diverifikasi]**
2. Kontras dihitung manual (WCAG 2.x); semua lulus AA. APCA tidak dihitung.
3. **Risiko terbesar: "dark developer tool" generik.** Penjagaan: tangga abu terukur, satu tirai putih bermakna, garis tergambar, partikel yang merespons pilihan, tipografi dengan bobot dan pelacakan yang diatur.
4. **Risiko partikel:** terlihat murahan bila banyak atau berjaring. Penjagaan: ≤ 40 titik, tanpa garis, hanya di Pembuka, mati di `lite`/`none`.
5. **Risiko performa:** kanvas + tirai `clip-path` di ponsel lemah. Penjagaan: tiga tingkat otomatis, jeda di luar layar, tes bingkai.
6. Plus Jakarta Sans umum dipakai; dipertahankan karena lokal dan terbaca baik.
7. Pasar: dugaan, belum diukur. Konten jujur: angka lama dihapus atau diberi label contoh.
8. **Langkah berikutnya:** pasok konten → bangun → uji ponsel nyata dan matriks 7 → perbaiki dua sumbu terlemah.

---

## 12. Peta file lama → baru

| File lama | Nasib |
|---|---|
| `App.tsx` | Dipecah: `Hero` (+ `ParticleField`), `RoleMatch`, `ProjectList`, `Experience`, `Contact`, `Curtain` (M5), `MotionProvider` (menetapkan `data-motion`). Hapus `handleSpotlightMove`, `ambient-*` |
| `Navbar.tsx` | Sederhanakan; M10; hapus `.kbd` dan tombol palet |
| `CommandPalette.tsx` | Dihapus |
| `ProjectModal.tsx` | Dihapus; isi pindah ke `<details>` (M8) |
| `ProjectPreview.tsx` | Diganti `ProjectSpecimen` kecil berwarna abu, berlabel "contoh" bila bukan data nyata |
| `ContactSection.tsx` | Pertahankan validasi; perbaiki 404; terima templat dari `RoleMatch`; M11; hapus copy implementasi |
| `global.css` | Ditulis ulang dari token bagian 5–6; tidak ada `--emerald/--sky/--amber` |
| `index.html` | `theme-color`, `color-scheme`, `og:image`, favicon; ganti font; skrip kecil penetap `data-motion` dan tema |
| `data/portfolio.ts` | Tidak diunggah. Tambah `matchesRoles`, `proof`, `isSample` per proyek |