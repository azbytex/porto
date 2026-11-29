# DESIGN.md v4 — Portofolio Azka Marta Viqar

Skill: no-slop-design · Mode Standard · Hanya dokumen desain
Bahasa: **Indonesia** (`<html lang="id">`) · Register: **R2 Composed** dengan gerak halus · Interaksi: **I3**

## Apa yang berubah dari v3

| Masukan | Perbaikan di v4 |
|---|---|
| Terlalu besar | Nama tidak lagi memenuhi lebar layar: maks. **96 px** (sebelumnya sampai 300 px). Isi 16 px, kontainer 1040 px, jarak antar bagian dipangkas. Dokumen ini juga dibuat jauh lebih ringkas |
| Palet menyakitkan mata | Warna *signal* neon dan bidang hijau penuh **dihapus**. Sekarang: satu hue hijau-sage yang redup + netral lembut. Tanpa warna proyek berbeda-beda. Kontras tinggi tetap, tetapi tidak ada putih/hitam murni |
| Simplified & modern | 4 bagian (bukan 5), tanpa bidang latar yang berubah bentuk, tanpa peta SVG. Gaya: ruang kosong banyak, garis tipis, sudut lembut, satu aksen |
| Animasi smooth & morph (dari sebelumnya) | **Dipertahankan**, tapi 8 gerak saja (bukan 16) dan lebih halus. Morph utama: daftar proyek **berpindah urutan** saat pengunjung memilih kebutuhan |

---

## 1. Yang dibuang dari kode lama dan bug yang harus diperbaiki

**Dibuang:** gradient teks, glow + grid latar, spotlight kartu, bento, kartu kode palsu `portfolio.config.ts`, pill status berdenyut, tiga CTA setara, modal, Palet Perintah Ctrl+K, Inter default.

**Bug (di luar gaya):**
1. Formulir menampilkan **sukses palsu** saat respons 404 → harus galat + tautan `mailto:`.
2. Kartu proyek `role="button"` berisi tautan (interaktif bersarang).
3. Modal tanpa jebakan fokus.
4. Copy membocorkan implementasi ("endpoint Vercel", "Mode preview lokal").
5. Angka rekaan di `ProjectPreview` ("96/100", "11.4 KB", "24ms") tampil sebagai fakta.
6. `index.html` tanpa `og:image`/`theme-color`; `/favicon.svg` tidak ada di unggahan.

`data/portfolio.ts` tidak diunggah, jadi tidak diaudit.

---

## 2. Brief singkat

- **Pengguna:** rekruter/dosen/tech lead (magang Software Engineering), klien freelance. Kemungkinan besar dari ponsel, 30–90 detik.
- **Tugas utama:** "Apakah Azka cocok untuk kebutuhan *saya*? Kalau ya, hubungi dengan pesan yang sudah terisi."
- **Kesan yang diingat:** rapi, jelas, bisa dibuktikan.
- **Anti-atribut:** mengilap, ramai, jargon, gelap-ala-Vercel.
- **Selesai bila:** tombol kontak ≤ 2 ketukan dari layar pertama; AA; tanpa gulir horizontal 320–2560 px; terbaca tanpa JS; ≥ 55 fps di ponsel menengah.

**Riset pasar:** jaringan mati, pengukuran pembanding **tidak dijalankan**. Dugaan: portofolio mahasiswa umumnya gelap, berkartu, penuh badge. Celahnya: tenang, terang-lembut, hemat warna. **[belum diverifikasi]**

**Referensi:** (1) aplikasi KAI Access / papan stasiun KRL: satu info per baris, teks jelas (lokal); (2) Plus Jakarta Sans, huruf rancangan Jakarta (lokal); (3) dokumentasi Stripe: contoh di samping penjelasan; (4) halaman buku catatan teknis: kolom tanggal di kiri, garis tipis (non-UI); (5) label kemasan satu warna (non-UI). Tanpa Dribbble/Behance.

---

## 3. Struktur halaman (4 bagian)

| # | Bagian | Isi | Perangkat |
|---|---|---|---|
| 1 | Pembuka | Nama, satu kalimat pitch, pemilih kebutuhan | Teks kiri, banyak ruang kosong |
| 2 | Proyek | 4 proyek sebagai daftar bergaris | Baris yang bisa dibuka; urutan berubah sesuai pilihan |
| 3 | Jejak | Pengalaman & pendidikan | Dua kolom: periode kiri, isi kanan |
| 4 | Kontak | Formulir + email + tautan | Satu kolom 560 px |

Tidak ada bagian Tentang terpisah (profil 2 kalimat di bawah pitch). Tech stack tidak berupa dinding chip: tampil di dalam tiap proyek sebagai satu kalimat.

### 3.1 Pembuka
- Nama dalam dua baris (`Azka Marta` / `Viqar`), `font-size: clamp(40px, 8vw, 96px)`, berat 600, huruf kecil-kapital biasa (bukan KAPITAL semua).
- Satu kalimat pitch `[diisi Anda]`, maks. 2 baris.
- **Pemilih kebutuhan:** label kecil "Saya mencari…" + segmen: `Magang Frontend` · `Magang Backend` · `Magang Fullstack` · `Proyek web`.
- Tinggi pembuka sekitar 70svh, bukan satu layar penuh.

### 3.2 Interaksi utama (disederhanakan)
Pilih satu kebutuhan → **dua proyek paling relevan naik ke atas daftar** (animasi pergeseran halus), diberi penanda "Relevan untuk Anda" dan latar tint hijau lembut; di bawah pemilih muncul satu kalimat bukti, mis. `[Untuk magang frontend: lihat Monolith UI dan LabFlow.]` (isi dari Anda). Tombol `Tulis pesan untuk peran ini` menggulir ke Kontak, pesan terisi templat yang bisa disunting.
- Tanpa peta SVG, tanpa bidang yang membesar.
- Tanpa JS: empat paragraf statis + `mailto:` dengan subjek sesuai.
- `aria-live="polite"` mengumumkan hasil; panah keyboard mengganti pilihan; fokus tidak berpindah otomatis.
- Isi faktual (pemetaan kebutuhan → proyek) **harus dari Anda**.

### 3.3 Proyek
Baris: nomor · judul · kategori · tahun · panah. Ketuk membuka `<details>` di tempat: Masalah → Pendekatan → Sorotan teknis → Teknologi (satu kalimat) → tautan Repo/Demo. Tautan berada di luar `summary` (tidak ada interaktif bersarang). Modal dihapus.
- Bukti visual: satu specimen kecil (tinggi ≤ 160 px) di dalam baris yang terbuka, digambar dengan CSS/SVG: batang respons, status tugas, komponen sungguhan, keluaran terminal. Bila bukan data nyata, diberi label **"contoh"**. Angka `11.4 KB`, `96/100`, `24ms` dihapus kecuali Anda ukur.

### 3.4 Jejak & 3.5 Kontak
- **Jejak:** periode (mono, muted) kiri, peran + organisasi + satu kalimat kanan; pemisah garis 1 px. Ponsel: periode di atas isi.
- **Kontak:** nama, email, pesan (≥ 10 karakter). Sukses **hanya** bila server 2xx; 404/jaringan = galat dengan teks "Pesan belum terkirim. Tulis langsung ke [email]." + `mailto:` berisi pesan. GitHub/LinkedIn sebagai teks (`github.com/[username]`).

### 3.6 Navigasi & footer
Bar atas statis (tanpa blur): merek kecil, 3 tautan, pengalih tema. Ponsel: ikon menu ↔ X. Footer satu baris: `© [tahun] Azka Marta Viqar` + pemilih gerak (`Penuh / Ringan / Mati`).

---

## 4. Gerak (halus, sedikit, bertugas)

### 4.1 Delapan gerak

| ID | Gerak | Tugas | Teknik |
|---|---|---|---|
| M1 | Nama naik per baris dari topeng | Mengarahkan bacaan pertama | `translateY(100%→0)`, 600 ms, jeda 80 ms |
| M2 | Indikator segmen meluncur ke pilihan | Menunjukkan pilihan aktif | layout spring (`snappy`) |
| M3 | **Daftar proyek berpindah urutan** + tint pada baris relevan | Menghubungkan pilihan dengan bukti | layout animation (FLIP), 450 ms |
| M4 | Baris proyek terbuka | Menampilkan detail tanpa kehilangan konteks | `grid-template-rows 0fr→1fr`, 260 ms; panah berputar |
| M5 | Indikator tautan aktif di nav meluncur; ikon menu ↔ X | Orientasi | layout spring; dua garis SVG diputar |
| M6 | Tombol kirim: label → spinner → centang digambar | Mengonfirmasi hasil | `opacity`/`transform`, `stroke-dashoffset` |
| M7 | Bagian naik 12 px + muncul, berurutan 40 ms, sekali | Ritme baca | `transform`+`opacity`, 400 ms |
| M8 | Ganti tema: pergantian warna lembut 200 ms (melingkar dari tombol bila View Transitions didukung) | Konfirmasi | transisi warna / `clip-path` |

Tidak ada gerak dekoratif (titik berdenyut, partikel, kursor kustom, paralaks).

### 4.2 Aturan agar tetap smooth
- Hanya `transform`, `opacity`, `clip-path`. Tidak ada `box-shadow`/`blur`/`width`/`height` animasi.
- Satu pustaka (`motion`, `LazyMotion`). **Tanpa pembajakan gulir.**
- ≤ 8 elemen beranimasi serentak; `will-change` hanya saat bergerak; CLS = 0; nama sudah terlihat di HTML pertama.
- Gerak yang terganggu input baru langsung melompat ke keadaan akhir.

### 4.3 Menyesuaikan perangkat (tiga tingkat)
`data-motion="full|lite|none"` pada `<html>`, ditetapkan sebelum cat pertama.

| Tingkat | Kapan | Perilaku |
|---|---|---|
| `none` | `prefers-reduced-motion: reduce` | Semua instan atau crossfade 120 ms |
| `lite` | Save-Data, memori ≤ 2 GB, CPU ≤ 4 inti, atau 20 bingkai awal rata-rata > 24 ms | M3, M4, M7 jadi pergantian sederhana; tanpa pecah per baris |
| `full` | Selain itu | Semua M1–M8 |

Penurunan otomatis bila terdeteksi bingkai panjang berulang saat gulir; pengguna bisa memilih manual di footer.

### 4.4 Token gerak
`ease.standard` `cubic-bezier(0.2, 0, 0, 1)` · `ease.out` `cubic-bezier(0.16, 1, 0.3, 1)` · spring `snappy` (stiffness 420, damping 34) · durasi 120 / 260 / 450 / 600 ms.

---

## 5. Warna (tenang, satu hue)

Satu hue hijau-sage redup (≈ 160°, chroma rendah) + netral lembut yang sedikit ke hijau. **Tidak ada warna proyek, tidak ada warna neon, tidak ada bidang warna penuh.** Aksen hanya untuk aksi, tautan, fokus, dan tint pilihan.

| Peran | Terang | Gelap |
|---|---|---|
| `bg` | `#F7F8F5` | `#121512` |
| `surface` | `#EEF0EB` | `#1A1E19` |
| `tint` (pilihan/relevan) | `#E1ECE5` | `#1F2B24` |
| `text` | `#1F241E` | `#E6E9E3` |
| `text.secondary` | `#4A5148` | `#B5BBB0` |
| `text.muted` | `#646B61` | `#8C9387` |
| `line` (dekoratif) | `#D9DDD5` | `#2B312A` |
| `line.strong` (kontrol) | `#8A9186` | `#5F675A` |
| `accent` (aksi/tautan) | `#2C6A4D` | `#8FC3A6` |
| `on-accent` | `#F7F8F5` | `#121512` |
| `error` (teks) | `#B03A2A` | `#EE9A8B` |

Gelap adalah palet sendiri (bukan inversi), dan dipilih mengikuti sistem dengan pengalih manual. Tanpa putih `#FFF` dan hitam `#000` murni agar mata tidak lelah. Tanpa gradien.

**Kontras (dihitung dengan rumus WCAG 2.x di sesi ini):**

| Pasangan | Terang | Gelap |
|---|---|---|
| `text` di `bg` | 14.82 | 15.00 |
| `text.secondary` di `bg` | 7.69 | 9.37 |
| `text.muted` di `bg` | 5.16 | 5.81 |
| `text.muted` di `surface` | 4.79 | 5.34 |
| `text` di `tint` | 13.04 | 11.98 |
| `accent` di `bg` | 6.01 | 9.22 |
| `accent` di `tint` | 5.29 | 7.36 |
| `on-accent` di `accent` (tombol) | 6.01 | 9.22 |
| `line.strong` di `bg` (kontrol, non-teks) | 3.04 | 3.13 |
| `error` di `bg` | 5.65 | 8.44 |

Pasangan tipis: `text.muted` di `surface` (4.79 terang) dan `line.strong` (3.04 terang); jangan dikecilkan atau ditransparankan. Galat selalu = ikon + teks, bukan warna saja. Nilai hex perlu dicek di layar nyata. **[belum diverifikasi]**

---

## 6. Tipografi dan ukuran (lebih kecil)

| Peran | Keluarga | Catatan |
|---|---|---|
| Semua teks | **Plus Jakarta Sans** 400 / 500 / 600 | Dirancang di Jakarta; ramah di layar kecil. Umum dipakai, jadi bobot dan pelacakan diatur sengaja |
| Data/kode | **JetBrains Mono** 400 | Hanya tahun, URL, keluaran terminal |

**[belum diverifikasi]** cakupan glyph dan tampilan di Android; cadangan `system-ui`. `font-display: swap`, subset Latin.

| Token | Ukuran | Tinggi baris | Pelacakan |
|---|---|---|---|
| `display` (nama) | `clamp(40px, 8vw, 96px)` | 1.02 | −0.03em |
| `h2` | `clamp(24px, 3.2vw, 36px)` | 1.15 | −0.02em |
| `h3` | 18–20 px | 1.3 | −0.01em |
| `body` | 16 px | 1.6 | 0 |
| `small` | 14 px | 1.5 | 0 |
| `mono` | 13 px | 1.5 | 0 |

Semua dalam `rem`. Baris isi maks. 60ch. Input ≥ 16 px (mencegah zoom iOS). Judul bagian: kalimat pendek, tanpa eyebrow `01 / …`.

**Bentuk & jarak:** kontainer 1040 px; gutter 20 px (ponsel) / 32 px (desktop); satuan dasar 4 px (4 · 8 · 12 · 16 · 24 · 40 · 64); jarak antar bagian 64–96 px. Radius: kontrol 10 px, panel 14 px. Tinggi kontrol 44 px. Tanpa bayangan; hierarki dari garis tipis, jarak, dan tint.

---

## 7. Responsif

| Lebar | Perilaku |
|---|---|
| **< 640** (ponsel, min. 320) | Satu kolom. Pemilih kebutuhan **daftar vertikal 4 pilihan** (tinggi 48). Periode Jejak di atas isi. Tiga aksi Kontak menumpuk, primer paling atas. Menu ikon ↔ X |
| **640–1023** | Satu kolom 640 px; pemilih 2×2; Jejak dua kolom 1:3 |
| **≥ 1024** | Kontainer 1040 px; pemilih satu baris; nav tautan inline |

- Ukuran nama dibatasi `min(8vw, 96px)` dan juga `min(…, 22svh)` agar tidak menutup layar lanskap pendek.
- Pakai `svh`/`dvh`, bukan `vh`; `env(safe-area-inset-*)` pada nav dan Kontak.
- Hover hanya tambahan; sentuh tidak boleh bergantung padanya. Target ≥ 44×44 px, jarak ≥ 8 px.
- Container query pada baris proyek yang terbuka (specimen menumpuk di bawah teks bila wadah < 480 px).
- Tanpa gulir horizontal 320–2560 px; keluaran terminal menggulir di dalam wadahnya.
- Form: `autocomplete`, `inputmode="email"`, `enterkeyhint="send"`; galat per kolom (`aria-describedby`).
- Tema: `prefers-color-scheme` + pengalih; `<meta name="color-scheme" content="light dark">` dan dua `theme-color`.
- **Matriks uji (belum dijalankan):** 320×568 · 390×844 · 412×915 · 768×1024 · 1024×768 · 1440×900 · 1920×1080 · lanskap 844×390 · zoom 200% · teks 150% · reduced-motion · Save-Data · tanpa JS · terang/gelap · iOS Safari, Chrome Android, Firefox, Chrome/Safari desktop.

---

## 8. Komponen & copy

| Komponen | Default | Hover | Fokus | Aktif | Nonaktif/Galat |
|---|---|---|---|---|---|
| Tombol primer | `accent` + `on-accent` | luminans −6% | cincin 2 px `accent`, offset 2 px | `scale(0.98)` | "Mengirim…" + spinner |
| Tombol teks | `accent`, garis bawah | garis bawah tebal | cincin sama | n/a | n/a |
| Segmen | garis `line.strong` | tint | cincin | indikator meluncur (M2) + centang | n/a |
| Baris proyek | judul + kategori | latar `surface` | cincin | terbuka (M4) | n/a |
| Input | garis `line.strong` | garis lebih gelap | cincin | n/a | garis `error` + ikon + teks |

Elemen asli lebih dulu (`<details>`, radio, `<button>`, `<a>`).
**Copy:** Indonesia, nada "saya", kalimat pendek, tombol = kata kerja + objek (`Tulis pesan`, `Salin email`). Dilarang: inovatif, solusi, passionate, terdepan, seamless. Buang semua frasa yang menjelaskan UI atau membocorkan implementasi.

---

## 9. Aksesibilitas (lantai)

AA di semua pasangan (bagian 5); fokus selalu terlihat; hasil interaksi di `aria-live`; warna bukan satu-satunya pembawa makna; `prefers-reduced-motion` → `none`; tanpa kedipan > 3 kali/detik; zoom 200% tanpa pemotongan; terbaca penuh tanpa JS; urutan DOM = urutan visual.

---

## 10. Yang harus Anda pasok / usulan

**Dipasok Anda:** kalimat pitch + profil 2 kalimat; pemetaan kebutuhan → proyek dan kalimat buktinya; hasil nyata tiap proyek; pengalaman & pendidikan; email, GitHub, LinkedIn; opsional `og:image` 1200×630.
**Usulan (ditandai `data-nsd-proposed` dan kata "usulan" di halaman sampai disetujui):** "Biasanya membalas dalam 1×24 jam"; status "Mencari magang mulai …"; segmen "Proyek web"; penghapusan Ctrl+K; pemilih gerak di footer.

---

## 11. Review of record

1. **Skrip pemeriksa** (`slop_lint.py`, `shoot.py`, `contrast.py`, `crit_board.py`) tidak ada di lingkungan ini: tidak ada render dan tidak ada skor kualitas. **[belum diverifikasi]**
2. Kontras dihitung manual (WCAG 2.x); semua lulus AA. APCA tidak dihitung.
3. Risiko: terlalu polos. Penjagaan: M3 (daftar berpindah) dan M2 adalah momen "hidup"; tipografi dan ruang kosong yang membawa karakter.
4. Risiko: Plus Jakarta Sans umum dipakai. Alasan dipertahankan: lokal, terbaca baik di layar kecil.
5. Pasar: dugaan, belum diukur.
6. Konten jujur: angka lama dihapus atau diberi label contoh.
7. **Langkah berikutnya:** pasok konten → bangun → uji ponsel nyata → perbaiki.

---

## 12. Peta file lama → baru

| File lama | Nasib |
|---|---|
| `App.tsx` | Dipecah: `Hero`, `RoleMatch`, `ProjectList`, `Experience`, `Contact`, `MotionProvider` (menetapkan `data-motion`). Hapus `handleSpotlightMove`, `ambient-*` |
| `Navbar.tsx` | Sederhanakan; M5; hapus `.kbd` dan tombol palet |
| `CommandPalette.tsx` | Dihapus |
| `ProjectModal.tsx` | Dihapus; isi pindah ke `<details>` (M4) |
| `ProjectPreview.tsx` | Diganti `ProjectSpecimen` kecil, berlabel "contoh" bila bukan data nyata |
| `ContactSection.tsx` | Pertahankan validasi; perbaiki 404; terima templat dari `RoleMatch`; M6; hapus copy implementasi |
| `global.css` | Ditulis ulang dari token bagian 5–6 |
| `index.html` | `theme-color`, `color-scheme`, `og:image`, favicon; ganti font; skrip kecil penetap `data-motion` dan tema |
| `data/portfolio.ts` | Tidak diunggah. Tambah `matchesRoles`, `proof`, `isSample` per proyek |