# DESIGN.md v3 — Portofolio Azka Marta Viqar

Mode: **Standard** · Skill: no-slop-design · Cakupan: redesign penuh, hanya dokumen desain
Bahasa halaman: **Indonesia** (`<html lang="id">`) · Register: **R3 Expressive** · Interaksi: **I3**

**Perubahan dari v2** (permintaan: lebih banyak morph dan transisi halus, palet warna lebih lengkap sebagai acuan, desain responsif):

| Permintaan | Di v3 |
|---|---|
| Lebih banyak morph & transisi halus | Katalog 16 morph (bagian 5.2): bidang warna yang berubah bentuk dan warna, shared-element, path morph, tema melingkar, tombol pill→lingkaran→centang. Semua tetap memakai tiga tingkat gerak adaptif |
| Palet lebih banyak | Skala 11 langkah untuk 6 keluarga warna + 5 warna *signal*, semua pasangan teks dihitung (bagian 6.1–6.3) |
| Responsif | Bagian 7 baru: 6 titik henti, container query, tipe fluid yang dihitung agar nama tidak meluap, tata letak per lebar, matriks uji |

Yang tetap: hue hijau sebagai merek, tipe poster, tanpa kartu/bento/gradient teks/glow/spotlight, konten jujur, tanpa pembajakan gulir.

---

## 0. Keputusan inti

| Hal | Keputusan |
|---|---|
| Satu gagasan | **"Satu bidang yang berubah."** Halaman terasa seperti satu lembar warna yang berubah bentuk dan warna mengikuti pengunjung, bukan lima bagian yang ditumpuk |
| Warna | Hijau = merek. Empat warna pendamping (teal, lime, amber, koral) punya tugas tetap: tiga menandai proyek/peran, koral hanya untuk galat |
| Gerak | Morph punya tugas (mengarahkan, menghubungkan, mengonfirmasi). Tiga tingkat: `full` / `lite` / `none`, dipilih otomatis |
| Responsif | Seluruh koreografi punya versi ponsel; scrollytelling berubah jadi tumpukan vertikal di bawah 900 px |

---

## 1. Audit file lama (ringkas)

**Dibuang** karena "terjadi", bukan dipilih: gradient teks, `.ambient-glow` + grid, `.spotlight-card`, `.bento-grid`, kartu kode palsu `portfolio.config.ts`, pill berdenyut, tiga CTA setara, Inter default, zinc tanpa hue, modal, Palet Perintah Ctrl+K.
**Dipertahankan:** empat bagian konten, empat proyek, validasi formulir, `lang="id"`, JetBrains Mono, hijau emerald.

**Bug yang harus diperbaiki (di luar gaya):**
1. Formulir menampilkan **sukses palsu** saat respons 404 → harus galat + tautan `mailto:`.
2. Kartu proyek `role="button"` berisi tautan (interaktif bersarang).
3. Modal tanpa jebakan fokus.
4. Copy membocorkan implementasi ("endpoint Vercel", "Mode preview lokal").
5. Angka rekaan di `ProjectPreview` ("96/100", "11.4 KB", "24ms") tampil sebagai fakta.
6. `index.html` tanpa `og:image`/`theme-color`; `/favicon.svg` tidak ada di unggahan.

`data/portfolio.ts` tidak diunggah, jadi tidak diaudit.

---

## 2. Brief

**Pengguna:** (1) rekruter/dosen/tech lead untuk magang Software Engineering, 30–90 detik, kemungkinan besar dari ponsel; (2) klien freelance; (3) sesama developer.
**Top job:** "Putuskan apakah Azka layak dihubungi untuk kebutuhan *saya*, lalu hubungi dengan pesan yang sudah terisi konteks."
**Diingat:** "Azka membangun hal yang bisa langsung dicoba, dan halamannya sendiri membuktikan itu."
**Atribut:** presisi, hidup, tenang, bisa dibuktikan. **Anti-atribut:** gelap-mengilap ala Vercel, pamer teknologi, jargon.
**Kriteria selesai:** tombol kontak ≤ 2 ketukan dari layar pertama; ≥ 55 fps di ponsel menengah; tanpa klaim tak bersumber; WCAG 2.2 AA; terbaca penuh tanpa JS; tanpa gulir horizontal di 320–2560 px.

---

## 3. Bahasa desain & referensi

**Status riset: sebagian.** Jaringan mati, jadi pengukuran pasar (`shoot.py --profile`) **tidak dijalankan**; `Market:` adalah dugaan (portofolio mahasiswa umumnya gelap, kartu berkisi, fade-in generik). **[belum diverifikasi]**

| Sumbu | Pilihan |
|---|---|
| Polaritas | Terang default; bidang hijau dan tinta di tengah; palet gelap penuh lewat sistem/pilihan |
| Hue | Hijau ≈ 160° + empat pendamping bertugas |
| Tipe | Grotesk berkarakter, poster, kinetik |
| Pemisah | Bidang warna yang berubah, bukan kartu |
| Kontrol | Sudut 4 px, tinggi 44–48 px |
| Gerak | Tinggi, morph, terarah, adaptif |
| Pembuka | Nama memenuhi lebar, muncul per baris |

**Departs on:** polaritas, pembuka, pemisah, kelas gerak, jumlah warna. Alasan: audiens membandingkan banyak portofolio di ponsel; keunggulan harus terasa dalam tiga detik pertama.

**Referensi (≥ 5, ≥ 30% non-UI, ≥ 2 lokal):**
1. Papan informasi stasiun KRL/Whoosh Bandung–Jakarta (lokal, non-UI). *Taken:* bidang warna besar, satu informasi per baris, pergantian tegas.
2. Kemasan/label cetak distro Bandung (lokal, non-UI). *Taken:* satu-dua tinta + kertas, tipe terpotong ke tepi.
3. Papan split-flap terminal. Non-UI. *Taken:* karakter berganti berurutan dengan ritme tetap.
4. Kartu sampel warna cat (palet bernomor per keluarga). Non-UI. *Taken:* skala berlangkah yang bisa dipakai sebagai acuan.
5. Dokumentasi Stripe (UI, global). *Taken:* contoh berjalan di samping penjelasan.
6. Situs studio Swiss-grid (UI, global). *Taken:* tipe memenuhi lebar, bidang berganti saat gulir.
7. Portofolio mahasiswa Indonesia: **[diprofilkan saat riset daring dijalankan]**.

Tidak ada referensi Dribbble/Behance.

---

## 4. Arah & struktur halaman

**Anchor:** tipe sebagai gambar (nama poster) + bidang warna yang berubah. **Foto:** nol (alasan: tidak ada foto berlisensi; stok generik adalah slop); opsional satu pas foto Anda di Jejak.

| # | Bagian | Bidang | Perangkat | Morph utama |
|---|---|---|---|---|
| 1 | Pembuka | Kertas | Nama poster + pitch + pemilih kebutuhan | M1 nama → merek, M2 indikator segmen |
| 2 | Cocokkan | **Warna peran** (default hijau signal) | Bidang penuh + peta kecocokan | M3 bidang tumbuh & berganti warna, M5 path morph |
| 3 | Proyek | **Tinta** + panel berwarna per proyek | Scrollytelling | M4 bentuk bidang, M6 shared element, M7 specimen, M12 batang |
| 4 | Jejak | Kertas-100 | Dua kolom, tahun di kiri | Garis tumbuh terhubung gulir |
| 5 | Kontak | Hijau-800 → kertas | Satu kolom tipe besar | M10 tombol kirim, M14 input |

Maks. 5 bagian. Tidak ada bagian Tentang terpisah (profil 2–3 kalimat di bawah pitch). Tech stack tidak berupa dinding chip: muncul di hasil interaksi dan di tiap proyek.

### 4.1 Pembuka
- `AZKA MARTA` / `VIQAR` dua baris, memenuhi lebar (ukuran dihitung di 7.2). Naik dari topeng `overflow: clip` (`translateY(110% → 0)`), 700 ms, jeda 90 ms antar baris. Teks ada di DOM sejak awal; hanya `transform` yang dianimasikan. **Tanpa splash/loading screen.**
- Pitch: satu kalimat `[diisi Anda]`, naik 20 px + `opacity`, 450 ms.
- **Gulir:** nama mengecil ke merek di bar atas (M1). Pointer halus + `full`: `wght` 600→700 mengikuti kursor (≤ 16 glyph, throttle rAF).

### 4.2 Signature interaction: "Cocokkan dengan kebutuhan Anda"
Pilih satu dari **Magang Frontend** · **Magang Backend / API** · **Magang Fullstack** · **Proyek web (freelance)** → hasil. ≤ 2 langkah.
- **Warna per pilihan:** Frontend = amber, Backend = teal, Fullstack = lime, Freelance = hijau. Bidang hasil **tumbuh dari titik ketukan** lalu **berganti warna** bila pilihan diganti (M3).
- **Peta (bukan tabel):** kiri "Yang Anda butuhkan" (3 butir), kanan "Bukti di proyek"; garis SVG digambar (`stroke-dashoffset`), dan saat pilihan berganti garis **berubah bentuk** menuju proyek baru (M5), bukan hilang lalu muncul.
- Tumpukan teknologi relevan: satu kalimat berjalan, kata muncul 25 ms berurutan.
- `Tulis pesan untuk peran ini` → gulir ke Kontak, pesan terisi templat yang bisa disunting.
- Fallback tanpa JS: empat paragraf statis + `mailto:` dengan subjek sesuai. `data-nsd-interaction="role-match"`, `aria-live="polite"`, panah mengganti radio.
- **Isi faktual (butir kebutuhan, pemetaan proyek) harus dari Anda** (bagian 10).

### 4.3 Proyek (scrollytelling, warna per proyek)
Bagian setinggi `n × 90svh`. Kiri daftar (judul, kategori, tahun, ringkasan satu kalimat); kanan **panel specimen sticky**.

| Proyek | Warna | Specimen hidup |
|---|---|---|
| Pulse Monitor | Teal | Batang waktu-respons bergulir; satu batang melonjak lalu pulih. Label **"contoh"** bila bukan data nyata |
| LabFlow Akademik | Lime | Baris tugas tercentang berurutan. Label **"contoh tampilan"** |
| Monolith UI (`@kromakit/primitives`) | Amber | Komponen **sungguhan** dari pustaka berganti status |
| EnvGuard | Hijau | Keluaran terminal diketik (salin dari eksekusi nyata) |

Detail proyek: `<details>` (tinggi dianimasikan lewat `interpolate-size: allow-keywords` atau `grid-template-rows: 0fr → 1fr`, 280 ms) dan, di peramban yang mendukung, **shared-element** judul via View Transitions (M6). Tautan Repo/Demo di luar `summary`. Modal dihapus. Angka `11.4 KB`, `96/100`, `24ms` dihapus kecuali Anda ukur.

### 4.4 Jejak
Dua kolom: periode (mono) kiri, peran + organisasi + satu kalimat kanan. Garis vertikal tumbuh mengikuti gulir (`scaleY`). Baris masuk berurutan 60 ms. Tahun paralaks ±12 px hanya `full`.

### 4.5 Kontak
Judul `Mari bicara.` per kata (80 ms). Tombol primer magnetik (≤ 8 px, hanya pointer halus). Kirim → M10. Sukses **hanya** bila 2xx; 404/jaringan = galat + `mailto:` berisi pesan. GitHub/LinkedIn sebagai teks (`github.com/[username]`).

### 4.6 Navigasi dan footer
Bar atas: merek (dari M1), tautan teks, indikator aktif yang meluncur dan berubah lebar (M13). Ponsel: hamburger ↔ X (M9) membuka lembar penuh. Sembunyi saat gulir turun, muncul saat gulir naik (`transform`, 250 ms). Tanpa pil, tanpa `backdrop-filter`. Footer satu baris: `© [tahun] Azka Marta Viqar`, pemilih gerak (`Penuh / Ringan / Mati`, `aria-pressed`), pengalih tema (M8).

---

## 5. Sistem gerak

### 5.1 Prinsip teknik agar halus
1. Hanya `transform`, `opacity`, `clip-path` (dan `d`/path lewat interpolasi angka sendiri). Dilarang menganimasikan `width/height/top/left`, `box-shadow`, `filter: blur`. Pengecualian: `font-variation-settings` pada nama pembuka (≤ 16 glyph, `full`); `@property` warna untuk bidang (lihat M3).
2. Satu pustaka: `motion` (paket Motion untuk React 19), `LazyMotion` + `domAnimation`. `scroll()`/`useScroll` memakai ScrollTimeline asli bila ada, JS bila tidak. **[belum diverifikasi]** dukungan peramban dan ukuran bundel versi terpasang.
3. **Tanpa pembajakan gulir.** Tidak ada Lenis/`preventDefault` pada wheel/touch. Kehalusan = animasi terhubung ke gulir asli.
4. `will-change` hanya pada elemen yang sedang bergerak; ≤ 12 elemen beranimasi serentak.
5. Tidak ada layout thrash; ukuran dibaca sekali (`ResizeObserver`), ditulis lewat `transform`.
6. CLS = 0: elemen bergerak sudah punya ruang final.
7. LCP: nama sudah terlihat di HTML pertama; animasi mulai setelah `DOMContentLoaded`.
8. Loop dijeda saat di luar layar, tab tersembunyi, atau `lite`.
9. Interupsi: gulir cepat atau input baru membatalkan sisa animasi dan melompat ke keadaan akhir.

### 5.2 Katalog morph

| ID | Morph | Tugas | Teknik | full | lite | none |
|---|---|---|---|---|---|---|
| M1 | Nama poster → merek di bar | Menghubungkan: halaman satu objek | `scale`+`translate`, terhubung gulir | ✓ | ✓ (sekali jalan, tanpa scrub) | ganti instan |
| M2 | Indikator segmen meluncur, lebar ikut label | Mengarahkan pilihan | layout spring `snappy` | ✓ | ✓ | instan |
| M3 | Bidang hasil tumbuh dari titik ketukan lalu **berganti warna** | Menghubungkan aksi dan akibat | `clip-path: circle()` 450 ms; warna via `@property --field` (`<color>`) 500 ms, interpolasi `in oklch` | ✓ | tumbuh saja, warna instan | instan |
| M4 | **Satu bidang latar tetap yang berubah bentuk** antar bagian (persegi → miring 6° → lingkaran besar → persegi) | Satu gagasan: satu lembar yang berubah | layer tetap, `clip-path: polygon()` 8 titik sama jumlahnya, terhubung gulir | ✓ | bidang statis per bagian | statis |
| M5 | Garis peta berubah bentuk ke proyek baru | Menunjukkan hubungan, bukan sekadar menampilkan | interpolasi angka `d` (struktur perintah sama), 420 ms | ✓ | gambar ulang sekali | instan |
| M6 | Judul baris proyek terbang ke panel detail | Melacak objek yang sama | View Transitions (`view-transition-name: proj-<id>`); cadangan `<details>` | ✓ bila didukung | `<details>` | `<details>` instan |
| M7 | Panel specimen berganti proyek: kerangka tetap, isi bergeser 24 px + `clip-path`, **warna panel berganti** (teal→lime→amber→hijau) | Mengarahkan proyek aktif | `clip-path` 350 ms + `@property` | ✓ | crossfade 150 ms | instan |
| M8 | Pergantian tema membuka **melingkar dari tombol** | Konfirmasi aksi | View Transitions + `clip-path: circle()` | ✓ bila didukung | instan | instan |
| M9 | Hamburger ↔ X; lembar menu terbuka melingkar dari tombol | Orientasi navigasi ponsel | dua garis SVG diputar; `clip-path` | ✓ | ✓ | instan |
| M10 | Tombol kirim: pill → lingkaran → spinner → centang digambar → kembali | Mengonfirmasi hasil | `clip-path: inset()` menyusut, label crossfade, `stroke-dashoffset` | ✓ | label saja | label saja |
| M11 | Ikon: panah ▸ ↔ ▾, salin ↔ centang | Status | rotasi / interpolasi path | ✓ | ✓ | instan |
| M12 | Batang Pulse Monitor antar sampel | Membuktikan "hidup" | `scaleY` + `spring.soft` | ✓ | statis | statis |
| M13 | Garis aktif nav meluncur dan berubah lebar | Posisi di halaman | layout spring | ✓ | ✓ | instan |
| M14 | Input: label naik, garis bawah tumbuh dari tengah; galat: garis berganti warna 150 ms + getar 2 siklus ±4 px | Umpan balik langsung | `transform`, `scaleX` | ✓ | tanpa getar | tanpa getar |
| M15 | Tautan jangkar: gulir halus ke bagian, garis bawah tautan menyapu | Orientasi | `scroll-behavior: smooth` (hormati reduced-motion) | ✓ | ✓ | instan |
| M16 | Pemilih gerak di footer: sakelar bergeser | Konfirmasi pengaturan | `translateX` | ✓ | ✓ | instan |

Tidak ada gerak dekoratif murni (titik berdenyut, partikel, kursor kustom). Gerak yang tidak ada di tabel ini tidak dibuat.

### 5.3 Penyesuaian otomatis (tiga tingkat)
Atribut `data-motion="full|lite|none"` di `<html>`, ditetapkan oleh skrip kecil sebelum cat pertama.

| Tingkat | Kapan | Perilaku |
|---|---|---|
| **none** | `prefers-reduced-motion: reduce` | Tanpa gerak gulir/paralaks/loop/pegas; status berganti instan atau crossfade 120 ms; specimen berhenti di bingkai akhir |
| **lite** | `Save-Data`, `deviceMemory ≤ 2`, `hardwareConcurrency ≤ 4`, atau tes bingkai gagal | Reveal sekali jalan (CSS, `opacity` + `translateY`), tanpa pecah huruf/loop/pointer/paralaks/M4; tetap ada M3 (tumbuh), M5 (gambar ulang), M9 |
| **full** | Selain di atas | Semua. Efek pointer hanya bila `(hover: hover) and (pointer: fine)` |

- **Tes bingkai:** ukur 20 bingkai `requestAnimationFrame` setelah cat pertama; rata-rata > 24 ms → `lite`.
- **Penurunan otomatis:** `long-animation-frame` > 100 ms terjadi > 3 kali dalam 5 detik gulir → turun satu tingkat, tidak naik lagi pada sesi itu.
- **Pilihan pengguna:** footer `Gerak: Penuh / Ringan / Mati`, disimpan di `localStorage` dalam `try/catch`.

### 5.4 Token gerak

| Token | Nilai |
|---|---|
| `ease.standard` | `cubic-bezier(0.2, 0, 0, 1)` |
| `ease.emphasized-out` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `ease.emphasized-in` | `cubic-bezier(0.7, 0, 0.84, 0)` |
| `spring.snappy` | stiffness 420, damping 34, mass 1 |
| `spring.soft` | stiffness 180, damping 24, mass 1 |
| `duration.fast / base / slow` | 120 / 280 / 520–700 ms |
| `stagger.char / word / row` | 25 / 80 / 60 ms (maks. 600 ms per kelompok) |

Total koreografi per bagian ≤ 1.2 s.

---

## 6. Sistem warna

Rasio kontras di bawah **dihitung dengan rumus WCAG 2.x di sesi ini**. Skala dibangun di OKLCH (kecerahan tetap per langkah, chroma menyempit di ujung terang dan gelap). APCA tidak dihitung. Nilai hex perlu dicek visual di perangkat nyata. **[belum diverifikasi]**

### 6.1 Skala 11 langkah (6 keluarga)

| Langkah | **Netral** (hue 130, ditarik ke hijau) | **Hijau** (merek, 162°) | **Teal** (205°) | **Lime** (125°) | **Amber** (80°) | **Koral** (32°) |
|---|---|---|---|---|---|---|
| 50 | `#F5F8F2` | `#F2F9F5` | `#F1F8F9` | `#F5F8F1` | `#FAF6F1` | `#FEF4F3` |
| 100 | `#EBEEE8` | `#E2F1E9` | `#E2F0F1` | `#EAEFE1` | `#F3ECDF` | `#FBE8E4` |
| 200 | `#DCDFDA` | `#CAE6D7` | `#CBE3E6` | `#D8E3C9` | `#EADCC6` | `#F8D5CE` |
| 300 | `#CACDC8` | `#ADD8C1` | `#AED4D9` | `#C4D3AC` | `#DEC9A7` | `#F2BEB3` |
| 400 | `#B5B9B2` | `#89C8A8` | `#8CC3C9` | `#ACC189` | `#D0B382` | `#EBA394` |
| 500 | `#9CA098` | `#59B38A` | `#5EADB6` | `#8FAA5E` | `#BF9752` | `#DF806E` |
| 600 | `#7D8278` | `#009965` | `#00929E` | `#6D8E17` | `#A97500` | `#CF533D` |
| 700 | `#60655B` | `#007C47` | `#007481` | `#507000` | `#8C5700` | `#AF2D18` |
| 800 | `#444A40` | `#005E2C` | `#005764` | `#365300` | `#6D3A00` | `#8D0000` |
| 900 | `#2D3229` | `#004415` | `#003D4A` | `#1F3A00` | `#532000` | `#6E0000` |
| 950 | `#191C16` | `#00260B` | `#00232A` | `#112000` | `#2F1200` | `#400000` |

**Signal (bidang besar, bukan teks kecil):** hijau `#4CE3A0` · teal `#56D2DF` · lime `#BBE26E` · amber `#F1BA4B` · koral `#F8907C`. Teks tinta `#191C16` di atasnya: 10.50 · 9.58 · 11.66 · 9.73 · 7.61.

Aturan: tanpa gradien apa pun. Morph warna adalah interpolasi antar warna datar (di OKLCH). Skala 500 jangan dipakai untuk teks.

### 6.2 Peran (semantic)

| Peran | Terang | Gelap |
|---|---|---|
| `surface.base` | Netral 50 | Netral 950 |
| `surface.sunken` | Netral 100 | Netral 900 |
| `surface.ink` (bidang Proyek) | Netral 950 | Netral 950 |
| `text.primary` | Netral 950 | Netral 100 |
| `text.secondary` | Netral 800 | Netral 300 |
| `text.muted` | Netral 700 | Netral 500 |
| `border.subtle` | Netral 200 | Netral 800 |
| `border.strong` | Netral 600 | Netral 600 |
| `action.primary` | Hijau 700 | Hijau 300 |
| `on-action` | Netral 50 | Netral 950 |
| `action.hover` | Hijau 800 | Hijau 200 |
| `field.brand` | Hijau signal | Hijau signal |
| `focus.ring` | Hijau 700 | Hijau 300 |
| `role.frontend` / `project.monolith` | Amber | Amber |
| `role.backend` / `project.pulse` | Teal | Teal |
| `role.fullstack` / `project.labflow` | Lime | Lime |
| `role.freelance` / `project.envguard` | Hijau | Hijau |
| `status.error` | Koral 700 (teks) · Koral signal (bidang) | Koral 300 |
| `status.success` | Hijau 700 | Hijau 300 |
| `status.warn` | Amber 700 | Amber 300 |

Koral **hanya** untuk galat/peringatan; tidak dipakai sebagai warna proyek atau dekorasi.

### 6.3 Kontras yang dihitung

**Terang (di atas Netral 50 `#F5F8F2`)**

| Pasangan | Rasio |
|---|---|
| Netral 950 (teks utama) | 16.07 |
| Netral 800 (sekunder) | 8.52 |
| Netral 700 (muted) | 5.58 |
| Hijau 700 (tautan/aksi) | 4.93 |
| Hijau 800 (hover) | 7.43 (sebagai latar dengan teks Netral 50) |
| Teal 700 / Lime 700 / Amber 700 / Koral 700 (teks aksen) | 5.14 / 5.35 / 5.63 / 6.10 |
| Teal 800 / Lime 800 / Amber 800 / Koral 800 | 7.69 / 8.18 / 8.69 / 9.19 |
| Netral 600 (garis kontrol, non-teks) | 3.67 |
| `on-action` Netral 50 di Hijau 700 | 4.93 |

Tombol berteks 4.93 lulus AA (≥ 4.5), tetapi hanya dengan teks ≥ 15 px berbobot 500+; jangan dikecilkan.

**Gelap / bidang tinta (di atas Netral 950 `#191C16`)**

| Pasangan | Rasio |
|---|---|
| Netral 100 (teks utama) | 14.71 |
| Netral 300 (sekunder) | 10.73 |
| Netral 500 (muted) | 6.48 |
| Hijau 300 (aksi/teks) | 10.97 |
| Teal 300 / Lime 300 / Amber 300 / Koral 300 | 10.84 / 10.88 / 10.68 / 10.49 |
| Teal 400 / Lime 400 / Amber 400 / Koral 400 | 8.83 / 8.81 / 8.57 / 8.37 |
| Netral 600 (garis kontrol, non-teks) | 4.38 |

**Di atas panel tinta terangkat (Netral 900 `#2D3229`)**

| Pasangan | Rasio |
|---|---|
| Netral 100 | 11.21 |
| Netral 400 | 6.59 |
| Netral 500 (muted) | 4.94 |
| Hijau 300 | 8.36 |

Pasangan dengan batas tipis (4.93 dan 4.94) tidak boleh dikecilkan atau ditransparankan. Garis `border.subtle` bersifat dekoratif dan bukan satu-satunya pembawa makna.

### 6.4 Penggunaan warna per layar

| Layar | Bidang dominan | Pendamping |
|---|---|---|
| Pembuka | Kertas | Hijau 700 hanya pada aksi dan fokus |
| Cocokkan | Signal sesuai peran | Tinta untuk teks; tanpa kartu/ikon di dalam bidang |
| Proyek | Tinta | Panel specimen berwarna signal proyek; teks aksen langkah 300/400 |
| Jejak | Netral 100 | Hijau 700 untuk tahun aktif |
| Kontak | Hijau 800 → Kertas | Tombol primer Hijau signal dengan teks tinta |

Proporsi per layar penuh: satu bidang ≈ 60%, tipografi ≈ 30%, aksen ≈ 10%. Tidak lebih dari dua warna signal terlihat serentak (kecuali sesaat di tengah morph).

---

## 7. Desain responsif

### 7.1 Titik henti dan lebar uji

| Nama | Lebar | Perangkat kira-kira | Catatan |
|---|---|---|---|
| `xs` | 320–479 | ponsel kecil/menengah | Lebar terkecil yang didukung: **320 px** |
| `sm` | 480–767 | ponsel besar, lanskap | |
| `md` | 768–1023 | tablet potret | |
| `lg` | 1024–1439 | tablet lanskap, laptop | |
| `xl` | 1440–1919 | desktop | |
| `2xl` | ≥ 1920 | layar lebar | Kontainer tidak melebar; nama poster dibatasi 300 px |

Layout utama dikendalikan **container query** (`container-type: inline-size`) pada peta kecocokan, panel specimen, dan baris Jejak, bukan hanya `@media`. `@media` dipakai untuk pergantian struktur halaman (scrollytelling ↔ tumpuk) dan kemampuan input.

### 7.2 Tipe fluid (dihitung agar nama tidak meluap)

Baris terpanjang nama, `AZKA MARTA` (10 karakter kapital), diperkirakan selebar ≈ **6.4 em** pada Familjen Grotesk 700 dengan pelacakan −0.04em. Karena itu:

`display.poster = clamp(40px, (100vw − 2·gutter) / 6.4, 300px)`, ditambah batas tinggi `min(…, 34svh)` agar tidak menutup layar lanskap pendek.

| Lebar | Gutter | Ukuran nama (hasil) |
|---|---|---|
| 320 | 20 | ≈ 44 px |
| 390 | 20 | ≈ 55 px |
| 768 | 32 | ≈ 110 px |
| 1440 | 40 | ≈ 212 px |
| 1920 | 40 | 287 px |
| 2560 | 40 | 300 px (batas) |

**[belum diverifikasi]** angka 6.4 em adalah perkiraan; ukur lebar sebenarnya setelah font dimuat (`getBoundingClientRect` pada `AZKA MARTA`) dan sesuaikan pembagi. Cadangan: `AZKA` dan `MARTA` dipecah jadi tiga baris di bawah 380 px bila meluap.

| Token | Ukuran | Tinggi baris | Pelacakan |
|---|---|---|---|
| `h2` | `clamp(28px, 5vw, 56px)` | 1.08 | −0.02em |
| `h3` | `clamp(20px, 2.4vw, 26px)` | 1.25 | −0.01em |
| `body` | `clamp(16px, 0.9vw + 13px, 18px)` | 1.6 | 0 |
| `small` | 14px | 1.5 | 0.005em |
| `mono` | 13px | 1.5 | 0 |

Semua dalam `rem` (200% zoom dan teks 150% tidak boleh memotong). Panjang baris isi maks. 62ch. Input ≥ 16 px agar iOS tidak memperbesar halaman.

### 7.3 Tata letak per lebar

| Bagian | `xs`–`sm` (< 768) | `md` (768–1023) | `lg`+ (≥ 1024) |
|---|---|---|---|
| Pembuka | Nama 2 baris memenuhi lebar; pitch; pemilih sebagai **daftar vertikal 4 radio** (tinggi 48) | Nama + pitch; pemilih 2×2 | Nama + pitch kiri; pemilih satu baris 4 segmen |
| Cocokkan | Peta **tumpuk vertikal**: kebutuhan lalu bukti; garis M5 menjadi konektor vertikal | Dua kolom, garis pendek | Dua kolom, garis penuh |
| Proyek | **Panel specimen sticky di atas** (tinggi 38svh), daftar di bawah; ketuk judul = ganti panel, bukan hanya gulir | Specimen sticky di atas 42svh, daftar di bawah | Dua kolom: daftar kiri, specimen sticky kanan |
| Jejak | Periode di atas, isi di bawah (tumpuk) | Dua kolom 1:3 | Dua kolom 1:3, garis tumbuh di tepi kiri |
| Kontak | Satu kolom penuh; tiga aksi **menumpuk**, primer paling atas | Satu kolom 640 px | Satu kolom 640 px, judul lebar |
| Nav | Hamburger ↔ X (M9), lembar penuh | Hamburger | Tautan inline + indikator M13 |

**Peralihan scrollytelling ↔ tumpuk pada 900 px:** satu aturan `@media (min-width: 900px)`; di bawahnya `position: sticky` panel berpindah ke atas dan tinggi bagian tidak lagi `n × 90svh`.

### 7.4 Perilaku adaptif lain
- **Tinggi layar:** gunakan `svh`/`dvh`, bukan `vh`. Lanskap ponsel (tinggi < 500 px): pembuka tidak setinggi layar; nama dibatasi 34svh; nav tidak sticky.
- **Safe area:** `padding: env(safe-area-inset-*)` pada nav, lembar menu, dan kontak (notch, bilah gestur).
- **Input:** `hover: hover` dan `pointer: fine` mengaktifkan magnetik, `wght` kursor, dan hover-state; sentuh tidak boleh bergantung pada hover. Target ≥ 44×44 px, jarak ≥ 8 px.
- **Gerak:** tingkat gerak ditentukan kemampuan perangkat (5.3), **bukan lebar layar**, tetapi koreografi tiap bagian punya versi ponsel (tumpuk, tanpa paralaks horizontal, ekspansi bidang dari titik ketuk).
- **Tema:** `prefers-color-scheme` + pengalih manual; `<meta name="color-scheme" content="light dark">` dan dua `theme-color`.
- **Form:** `autocomplete` (`name`, `email`), `inputmode="email"`, `enterkeyhint="send"`; pesan galat per kolom dengan `aria-describedby`.
- **Tidak ada gulir horizontal** di 320–2560 px; tabel/kode lebar (EnvGuard) menggulir di dalam wadahnya sendiri (`overflow-x: auto`).
- **Tanpa gambar bitmap wajib:** tidak ada `srcset` yang diperlukan; `og:image` 1200×630 disediakan terpisah.

### 7.5 Matriks uji (belum dijalankan)

320×568 · 360×800 · 390×844 · 412×915 · 768×1024 · 1024×768 · 1280×720 · 1440×900 · 1920×1080 · 2560×1440 · lanskap 844×390 · zoom 200% · teks 150% · `reduced-motion` · `Save-Data` · tanpa JS · terang dan gelap · iOS Safari, Chrome Android, Firefox, Chrome/Edge desktop, Safari desktop. **[belum diverifikasi]**

---

## 8. Tipografi

| Peran | Keluarga | Bobot |
|---|---|---|
| Tampilan, judul, isi | **Familjen Grotesk** | 400–700 |
| Data/kode | **JetBrains Mono** | 400–500 |

Inter ditinggalkan karena default tanpa keputusan. **[belum diverifikasi]** cakupan glyph Latin-Indonesia dan tampilan di Android; cadangan `system-ui`. `font-display: swap`, subset Latin, *preload* satu file bobot 600. Tanpa eyebrow `01 / …`; judul bagian kalimat deklaratif pendek.

---

## 9. Komponen, copy, aksesibilitas

**Komponen (matriks status):**

| Komponen | Default | Hover (pointer halus) | Fokus | Aktif | Nonaktif/Galat |
|---|---|---|---|---|---|
| Tombol primer | `action.primary` + `on-action` | `action.hover`, tarik magnetik | cincin 3 px, offset 2 px | `scale(0.97)` pegas | label "Mengirim…" + spinner (M10) |
| Tombol teks | teks hijau, garis bawah 1 px | garis bawah menyapu 180 ms | cincin sama | n/a | n/a |
| Segmen (radio) | garis 1.5 px | garis `action.primary` | cincin | indikator meluncur (M2), centang | n/a |
| Baris proyek | judul + ringkasan | judul bergeser 6 px | cincin | menyala, panel berganti (M7) | n/a |
| Input | garis 1.5 px | garis lebih gelap | cincin + label naik (M14) | n/a | galat: garis `status.error` + ikon + teks |

Elemen asli lebih dulu: `<details>`, `<input type="radio">`, `<button>`, `<a>`. Bentuk: radius kontrol 4 px, bidang warna 0, tanpa bayangan. Satuan dasar 6 px (6 · 12 · 18 · 30 · 48 · 78 · 120). Tinggi kontrol 44 px, tombol primer 48 px.

**Copy:** Bahasa Indonesia, nada "saya", kalimat pendek, tombol = kata kerja + objek. Dilarang: inovatif, solusi, passionate, terdepan, seamless. Status hanya bila benar (`Mencari magang mulai [bulan tahun]`). Galat: apa yang terjadi + langkah berikut. Buang: subjudul penjelas UI, frasa yang membocorkan implementasi.

**Aksesibilitas (lantai di semua tingkat gerak):**
- AA pada semua pasangan teks (6.3); kontrol ≥ 3:1; fokus selalu terlihat dan tidak berpindah otomatis.
- Hasil interaksi di `aria-live="polite"`; peta SVG punya `<title>` + daftar teks setara.
- Warna bukan satu-satunya pembawa makna (galat = ikon + teks; pilihan = isi + centang). Morph warna (M3, M7) selalu disertai label teks.
- `prefers-reduced-motion` → `none`. Tidak ada kedipan > 3 kali/detik. View Transitions dimatikan pada `none`.
- Scrollytelling terbaca linear di DOM; specimen punya teks pengganti.
- Terbaca penuh tanpa JS.

---

## 10. Anggaran, konten yang harus Anda pasok, usulan

| Anggaran | Target |
|---|---|
| JS gerak (gzip) / seluruh JS | ≤ 35 KB / ≤ 120 KB |
| Kecepatan bingkai | ≥ 55 fps ponsel menengah; ≥ 50 fps dengan CPU throttle 4× |
| LCP / CLS / INP | ≤ 2.5 s (4G) / 0 / ≤ 200 ms |
| Elemen beranimasi serentak | ≤ 12 |

**Dipasok Anda:** kalimat pitch dan profil 2–3 kalimat; butir kebutuhan dan pemetaan segmen → proyek; hasil nyata tiap proyek (uptime, ukuran bundel yang diukur, dll.); pengalaman dan pendidikan; username GitHub/LinkedIn dan email; opsional pas foto dan `og:image`.
**Usulan (ditandai `data-nsd-proposed` dan kata "usulan" di halaman sampai disetujui):** "Biasanya membalas dalam 1×24 jam"; status "Mencari magang mulai …"; segmen freelance; penghapusan Ctrl+K; pemilih gerak di footer.

---

## 11. Review of record

1. **Gerbang 0 (skrip) tidak dijalankan:** `slop_lint.py`, `shoot.py`, `contrast.py`, `crit_board.py` tidak ada di lingkungan ini. Tidak ada render dan tidak ada skor Gate 14. **[belum diverifikasi]**
2. Kontras dihitung manual (WCAG 2.x). Dua pasangan tipis (4.93 dan 4.94) ditandai.
3. **Risiko terbesar:** 16 morph + warna per proyek bisa terasa ramai. Penjagaan: tiap morph ada tugasnya (5.2), maks. dua warna signal terlihat serentak, `lite`/`none` otomatis.
4. **Risiko performa:** M4 (layer tetap ber-`clip-path`) dan M6/M8 (View Transitions) paling mahal; keduanya mati di `lite`. Perlu uji di ponsel nyata.
5. **Risiko meluap:** pembagi 6.4 untuk nama adalah perkiraan; harus diukur dengan font asli.
6. **Pasar:** dugaan, belum diukur.
7. **Konten jujur:** angka lama dihapus atau diberi label contoh; janji balasan jadi usulan.
8. **Bug lama** (sukses palsu 404, interaktif bersarang, modal tanpa fokus) tercatat di bagian 1.
9. **Langkah berikutnya:** pasok konten → profil pasar → bangun → uji ponsel nyata dan matriks 7.5 → `shoot.py` + `crit_board.py` → perbaiki dua sumbu terlemah.

---

## 12. Peta file lama → baru

| File lama | Nasib |
|---|---|
| `App.tsx` | Dipecah: `Hero`, `RoleMatch`, `ProjectStory`, `Experience`, `Contact`, `MotionProvider` (menetapkan `data-motion`), `FieldLayer` (M4). Hapus `handleSpotlightMove`, `ambient-*` |
| `Navbar.tsx` | Merek menerima M1; indikator M13; hamburger M9; hapus `.kbd` dan tombol palet |
| `CommandPalette.tsx` | Dihapus (v1) |
| `ProjectModal.tsx` | Dihapus; isi pindah ke `<details>` + M6 |
| `ProjectPreview.tsx` | Diganti `ProjectSpecimen` (hidup, berlabel "contoh" bila bukan data nyata, patuh `data-motion`, warna per proyek) |
| `ContactSection.tsx` | Pertahankan validasi; perbaiki 404; terima templat dari `RoleMatch`; M10, M14; hapus copy implementasi |
| `global.css` | Ditulis ulang dari token 5.4, 6, dan 7; kelas lama tidak dipakai ulang; warna morph didaftarkan dengan `@property` |
| `index.html` | `theme-color` (terang/gelap), `color-scheme`, `og:image`, favicon; ganti font; skrip kecil yang menetapkan `data-motion` dan tema sebelum cat pertama |
| `data/portfolio.ts` | Tidak diunggah. Tambah `matchesRoles`, `proof`, `isSample`, `color` per proyek |