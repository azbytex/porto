# DESIGN.md — Portofolio Azka Marta Viqar (desain ulang)
 
Mode: **Standard** · Skill: no-slop-design · Cakupan: redesign penuh, hanya dokumen desain (tanpa kode)
Bahasa halaman: **Indonesia** (`<html lang="id">`), Primary language: `id`
 
> Dokumen ini adalah satu-satunya keluaran. Tidak ada token JSON, prototipe, atau screenshot.
> Hal yang **tidak bisa saya verifikasi** (jaringan mati, `shoot.py`/`contrast.py` tidak ada di lingkungan ini) ditandai **[belum diverifikasi]** di bagian Review.
 
---
 
## 0. Asumsi yang saya putuskan sendiri
 
Skill meminta empat pertanyaan sebelum mulai. Anda ingin langsung ke dokumen, jadi keempatnya saya putuskan dan saya tulis di sini. Koreksi bila salah, sisanya otomatis menyesuaikan.
 
| Pertanyaan | Keputusan | Alasan |
|---|---|---|
| (a) Pasar & bahasa | Indonesia, bahasa Indonesia, perangkat dominan ponsel Android, koneksi bervariasi | Pemilik di Bandung, copy sudah berbahasa Indonesia, target magang/freelance lokal |
| (b) Design system | Tidak ada yang mengikat. Palet zinc-gelap di `global.css` dianggap **titik awal yang diganti**, bukan sistem yang diadopsi | Anda meminta "buat ulang"; hanya satu warna (emerald) yang berfungsi sebagai identitas, jadi itu yang dipertahankan |
| (c) Satu hal yang harus diingat | "Azka membangun hal yang bisa langsung dicoba, bukan sekadar daftar teknologi." | Empat proyeknya (monitor uptime, alat akademik, pustaka komponen, CLI) semuanya punya bukti yang bisa ditunjukkan |
| (d) Register ekspresi | **R2 Composed**, naik ke R3 hanya di layar pertama | Audiens memutuskan cepat (rekruter, tech lead) dan butuh bukti, bukan pertunjukan. Biaya R3 penuh (ilustrasi/gerak berat) tidak sebanding dengan ukuran konten |
 
**Interaksi:** I3, satu *signature interaction* (bagian 4).
**Mode permukaan:** Persuade.
 
---
 
## 1. Audit file yang diunggah (Phase 0)
 
Yang ada: React + Vite, satu halaman, 4 bagian, 4 proyek. Struktur kontennya sehat. Yang bermasalah adalah **kulitnya**: hampir setiap keputusan visual adalah default yang "terjadi", bukan dipilih.
 
### 1.1 Tanda slop yang ditemukan (dan keputusan penggantinya)
 
| Ditemukan di kode | Mengapa slop | Diganti dengan |
|---|---|---|
| `.hero-title` gradient teks putih→abu (`background-clip: text`) | Tanda paling dikenal dari halaman buatan AI | Warna solid, ukuran poster |
| `.ambient-glow` radial + `.ambient-grid` bermask | Glow dan grid dekoratif tanpa fungsi | Dihapus. Permukaan polos, satu bidang warna |
| `.spotlight-card` + `handleSpotlightMove` | Efek hover ikut kursor di semua kartu; tidak ada di ponsel | Dihapus. Hover = perubahan garis/warna saja |
| `.bento-grid` col-7/col-5 | Bento karena refleks | Daftar berbaris (ledger) dan satu paragraf panjang |
| Kartu hero "`portfolio.config.ts`" | Kode palsu sebagai hiasan; "Vercel Ready" bukan nilai bagi pengunjung | Dihapus. Diganti anchor tipografi |
| Status pill berdenyut hijau | Klaim "siap" tanpa data; animasi tak berguna | Satu baris teks status yang jujur (bagian 6) |
| Tiga tombol di hero (Lihat Proyek, Hubungi, Salin Email) | Tiga CTA setara = tidak ada CTA | Satu aksi utama: pilih kebutuhan Anda (signature interaction) |
| Chip untuk semua hal; kartu dalam kartu (modal berisi kartu) | Satu perangkat dipakai di semua tempat | Teks berjalan, daftar bergaris, tabel kecil seperlunya |
| Inter + JetBrains Mono, skala 15px | Default; tidak ada keputusan tipe | Familjen Grotesk + JetBrains Mono (bagian 5) |
| Semua permukaan zinc-950, aksen `#fafafa` | Tidak ada hue; "dev tool gelap" yang tidak dipilih | Hue merek hijau (bagian 5) |
| `ProjectPreview` berisi angka rekaan ("96/100", "11.4 KB", "200 OK · 24ms") | Metrik tanpa sumber, tampil sebagai fakta | Wajib diberi label **contoh**, atau diganti data nyata |
| Palet Perintah Ctrl+K untuk 4 bagian | Fitur untuk 4 tautan; sebagian besar pengunjung ada di ponsel | Dihapus pada v1 (bagian 8) |
 
### 1.2 Temuan fungsional & aksesibilitas (bukan soal gaya, tetap harus diperbaiki)
 
1. **Formulir menampilkan "sukses" saat respons 404** (`ContactSection.tsx`). Pesan tidak terkirim tetapi pengunjung diberi tahu seolah terkirim. Ini pesan hilang diam-diam. Harus berstatus **galat** dengan tautan email.
2. **Kartu proyek memakai `role="button"` tetapi berisi tautan** (Repo, Demo): interaktif bersarang, pembaca layar dan keyboard bermasalah. Ganti dengan satu `<button>` judul + tautan di luar tombol, atau ubah baris jadi `<details>` (bagian 4.3).
3. **Modal tanpa jebakan fokus dan tanpa pengembalian fokus.** Gunakan elemen `<dialog>` asli atau hilangkan modal (keputusan: dihilangkan, lihat 4.3).
4. **Teks copy membocorkan implementasi**: "terhubung ke serverless endpoint `/api/contact` untuk deployment Vercel", "Pesan berhasil dikirim melalui endpoint Vercel!", "Mode preview lokal". Pengunjung tidak peduli. Dihapus.
5. `Biasanya membalas dalam 1×24 jam` adalah janji yang belum Anda nyatakan: masuk daftar **Usulan untuk dikonfirmasi** (bagian 9).
6. `index.html` tidak punya `og:image`, `theme-color`, maupun `<meta name="color-scheme">`; favicon merujuk `/favicon.svg` yang belum ada di unggahan.
7. Tombol nav ponsel dan `.kbd` bertuliskan "Ctrl K" tidak relevan di layar sentuh.
---
 
## 2. Brief
 
**Produk:** situs portofolio pribadi satu halaman.
**Pengguna utama (urut prioritas):**
1. Rekruter/dosen/tech lead di Indonesia yang menilai kelayakan magang Software Engineering. Waktu 30–90 detik, kemungkinan besar dari ponsel (tautan dari WhatsApp/LinkedIn).
2. Klien freelance (UMKM, startup) yang ingin tahu "bisakah dia membuat ini".
3. Sesama developer: penelusur repositori. Tidak perlu dilayani lebih jauh dari tautan Repo.
**Top job:** "Putuskan apakah Azka layak dihubungi untuk kebutuhan *saya*, lalu hubungi dia, dengan pesan yang sudah terisi konteksnya."
 
**Anti-atribut:** gelap-mengilap, "ala Vercel/Linear", pamer teknologi, jargon "solusi inovatif", sok-korporat, kompetitif ("top 1%").
**Atribut:** presisi, tenang, bisa dibuktikan, hangat tapi tidak lucu, bergaya dokumen teknis yang dirawat baik.
 
**Kriteria selesai:**
- Pengunjung ponsel mencapai tombol kontak dalam ≤ 2 ketukan dari layar pertama.
- Tiap angka/klaim di halaman punya sumber atau label "contoh/usulan".
- WCAG 2.2 AA; fokus terlihat; target sentuh ≥ 44 px; gerak berkurang dihormati.
- Berat halaman awal < 200 KB di luar font (belum ada gambar wajib).
---
 
## 3. Riset & bahasa desain pasar
 
**Status riset: sebagian.** Jaringan tidak tersedia di sesi ini, jadi `shoot.py --profile` (pengukuran sidik jari pasar) **tidak dijalankan**. Di bawah adalah pengetahuan saya tentang kategori, bukan hasil ukur. **[belum diverifikasi]** Jalankan profil pada 3–4 portofolio nyata (≥ 2 lokal) sebelum membangun, lalu perbarui baris `Market:`.
 
**Market (dugaan, bukan ukuran):** portofolio developer mahasiswa Indonesia dan global dominan: permukaan gelap, tipografi sans netral, kartu proyek berkisi tiga, badge teknologi, hero dengan nama + peran + dua tombol. Variasinya sedikit, itulah celahnya.
 
**Bahasa desain halaman ini (sembilan sumbu, ringkas):**
 
| Sumbu | Pilihan | Berbeda dari dugaan pasar? |
|---|---|---|
| Polaritas permukaan | **Terang default**, gelap sebagai palet terpisah mengikuti sistem | Ya |
| Hue | Hijau tua (hue merek ≈ 160°) | Ya (pasar: biru/ungu/putih) |
| Kelas tipe tampilan | Grotesk berkarakter, ukuran poster | Sebagian (pasar: sans netral kecil) |
| Kepadatan | Sedang; baris panjang dengan ruang kosong | Ya |
| Perangkat pemisah | Garis tipis + jeda ruang, tanpa kartu | Ya |
| Bentuk kontrol | Sudut kecil 4 px, tinggi 44 px | Sebagian |
| Gerak | Rendah; hanya transisi struktur | Ya |
| Bahan | Kertas datar + satu bidang warna | Ya |
| Tata letak pembuka | Tipografi memenuhi lebar, bukan heading-kiri + panel-kanan | Ya |
 
**Departs on:** polaritas (terang), pembuka (tipe memenuhi lebar, bukan heading + panel), perangkat (tanpa kartu), tipe (grotesk poster).
**Alasan:** target utama membuka tautan di ponsel pada siang hari; halaman terang terbaca di luar ruangan dan terlihat berbeda di antara tumpukan portofolio gelap yang akan dibandingkan rekruter. Ini keputusan brief, bukan selera.
 
**Convergence overrides:** `design_log.py check` tidak dijalankan (skrip tidak tersedia). Tidak ada riwayat proyek yang bisa dibandingkan. **[belum diverifikasi]**
 
### Referensi (annotated; ≥ 5, ≥ 30% non-UI, ≥ 2 lokal)
 
1. **Buku panduan teknis Indonesia (mis. dokumen standar SNI/panduan kampus)**. Lokal, non-UI. *Taken:* penomoran bagian "1.2 / 3.1" dan hirarki judul yang tegas.
2. **Papan jadwal dan penunjuk di stasiun KRL/Kereta Cepat Whoosh (Bandung–Jakarta)**. Lokal, non-UI. *Taken:* teks bidang-warna besar, keterbacaan jarak jauh, satu informasi per baris.
3. **Kemasan produk distro Bandung (label cetak satu warna)**. Lokal, non-UI. *Taken:* satu warna tinta + kertas, tipe besar terpotong ke tepi.
4. **Lembar spesifikasi komponen elektronik (datasheet)**. Non-UI. *Taken:* tabel kecil yang rapat dan nomor revisi, dipakai hanya di jejak/pengalaman.
5. **Buku catatan lab dengan kertas berpetak (bukan efek "paper"; hanya logika)**. Non-UI. *Taken:* baris sejajar dengan kolom tanggal di kiri.
6. **Dokumentasi Stripe** *(UI, global)*. *Taken:* contoh langsung yang bisa dijalankan di samping penjelasan, dan hasilnya langsung terlihat.
7. **Situs studio Swiss-grid seperti Experimental Jetset** *(UI, global)*. *Taken:* tipe yang memenuhi lebar tanpa hiasan.
Tidak ada referensi dari Dribbble/Behance. Daftar tautan sumber **[perlu dilengkapi saat riset daring dijalankan]**.
 
---
 
## 4. Arah desain (rekomendasi)
 
### 4.0 Satu kalimat arah
 
> **"Lembar kerja yang dirawat"**: halaman terang bernada dokumen teknis, nama Azka di ukuran poster sebagai satu-satunya gambar, satu bidang hijau sebagai pusat interaksi, dan bukti proyek yang ditampilkan seperti baris catatan, bukan kartu.
 
**Anchor type:** *Tipe sebagai gambar* (nama poster-scale), ditambah *bidang warna* (hijau sinyal) untuk blok pemilih kebutuhan.
**Fotografi:** nol sebagai default. Alasan tertulis: tidak ada foto lisensi yang tersedia dan foto ruang kerja generik adalah stok yang tidak dipilih. **Opsional:** satu pas foto Anda, jika dipasok sendiri, lulus uji tiga-kecocokan (orang yang sama, tampak wajar, kualitas konsisten). Letakkan di bagian Tentang, bukan di hero.
 
### 4.1 Struktur halaman (5 bagian, urutan diturunkan dari konten)
 
| # | Bagian | Perangkat tata letak | Mengapa di sini |
|---|---|---|---|
| 1 | **Pembuka** | Nama memenuhi lebar viewport, dua baris, ukuran poster. Di bawahnya satu kalimat pitch dan pemilih kebutuhan (mulai interaksi). | Layar pertama harus menjawab "siapa" dan "apa yang bisa saya lakukan di sini" |
| 2 | **Cocokkan** (signature interaction, hasil) | Bidang hijau penuh-lebar, hasil digambar sebagai peta dua kolom | Interaksi ada di bagian 1–2, terjangkau dari layar pertama |
| 3 | **Proyek** | Indeks berbaris (satu baris per proyek, buka-tutup di tempat) | Bukti; empat proyek tidak perlu kisi |
| 4 | **Jejak** (pengalaman & pendidikan) | Dua kolom dengan tahun di kiri, hanya teks | Memberi jeda visual dari baris proyek |
| 5 | **Kontak** | Satu kolom lebar; pesan sudah terisi dari pilihan | Konversi dengan konteks terbawa |
 
Tidak ada bagian "Tentang" terpisah: paragraf profil (2–3 kalimat) ditempatkan di bawah pitch pembuka. Tech stack tidak lagi berupa dinding chip; stack muncul **di dalam hasil interaksi** dan **di dalam tiap proyek**, tempat ia punya konteks.
 
### 4.2 Pembuka (layar pertama)
 
- **Gerakan berani:** `AZKA MARTA VIQAR` dalam dua baris (`AZKA MARTA` / `VIQAR`), tinggi huruf mengisi ± 40% viewport di ponsel dan desktop, `font-size: clamp()` berbasis lebar viewport. Ini *poster-scale type* sebagai anchor.
- **Di bawahnya:** satu kalimat, ± 14 kata, mis. `[Mahasiswa IT di Bandung yang membangun aplikasi web dan alat backend. Sedang mencari magang Software Engineering.]` (isi final dari Anda; lihat bagian 9).
- **Aksi:** satu kontrol, bukan tiga: **"Saya sedang mencari…"** → segmen pilihan (bagian 4.4). Satu tautan teks sekunder `Lihat proyek` di sampingnya.
- **Yang dihapus dari hero lama:** pill status berdenyut, kartu kode, tiga tombol, baris ikon sosial di hero (pindah ke Kontak dan footer).
- **Titik fokus tunggal:** nama. Segmen pilihan berada di bawah garis lipat ponsel hanya jika layar < 640 px tinggi; jika terjadi, nama berkurang ke `clamp` minimum, bukan kontrol yang turun.
### 4.3 Proyek: indeks berbaris, bukan kartu, bukan modal
 
Setiap proyek = satu baris dengan kolom: `No. · Judul · Kategori · Tahun · ▸`.
 
- Ketuk baris membuka isinya **di tempat** dengan `<details>`/`<summary>`: masalah, pendekatan, sorotan teknis, tumpukan teknologi, tautan Repo/Demo. Modal dihapus (menyelesaikan masalah fokus-jebakan otomatis).
- Sebelum dibuka: judul + ringkasan satu kalimat. Sesudah dibuka: "Masalah → Pendekatan → Hasil" sebagai tiga paragraf pendek bernomor, **bukan tiga kartu**.
- Bukti visual (menggantikan `ProjectPreview`): satu *specimen* per proyek yang dipakai untuk bukti, digambar dengan CSS/SVG, tanpa gambar bitmap:
  - **Pulse Monitor:** deretan batang waktu-respons. Tiap batang diberi label **"contoh"** bila bukan data nyata.
  - **LabFlow Akademik:** dua baris status tugas. Label **"contoh tampilan"**.
  - **Monolith UI (`@kromakit/primitives`):** spesimen komponen yang **benar-benar dirender** dari pustakanya (bukan pil teks).
  - **EnvGuard:** keluaran terminal singkat. Boleh nyata karena ini CLI; salin keluaran dari eksekusi sebenarnya.
- Angka seperti `11.4 KB`, `96/100`, `24ms` **dihapus kecuali Anda mengukurnya** (bagian 9).
- Tautan Repo/Demo berada di dalam isi buka, di luar `summary`, sehingga tidak ada interaktif bersarang.
### 4.4 Signature interaction: "Cocokkan dengan kebutuhan Anda"
 
**Top job yang dijawab:** apakah Azka cocok untuk kebutuhan saya?
 
**Alur (≤ 2 langkah, tampilan hasil terlihat):**
1. Pengunjung memilih satu dari empat segmen (radio, bukan dropdown): `Magang Frontend` · `Magang Backend / API` · `Magang Fullstack` · `Proyek web (freelance)`.
2. Hasil muncul di bidang hijau di bawahnya, tanpa tombol "Kirim":
   - **Peta kecocokan** (bukan tabel kertas): dua kolom bersarang. Kiri = "Yang Anda butuhkan" (3 hal dari segmen, tertulis oleh Anda). Kanan = "Bukti di proyek" dengan garis penghubung ke baris proyek relevan di bagian 3. Garis digambar ulang saat pilihan berganti (SVG, `stroke-dashoffset`, 220 ms, dimatikan bila `prefers-reduced-motion`).
   - Di bawah peta: **tumpukan teknologi relevan** sebagai satu kalimat berjalan (bukan chip).
   - Tombol utama **`Tulis pesan untuk peran ini`** menggulir ke Kontak; kolom pesan terisi templat yang bisa disunting: `Halo Azka, saya mencari [peran] dan tertarik pada [proyek relevan]. …`.
3. Pilihan juga menyorot (garis hijau 2 px di kiri) baris proyek yang relevan di bagian 3 dan tidak mengubah urutan baris.
**Bentuk hasil:** peta/diagram yang digambar ulang. Bukan struk, bukan surat, bukan kalender.
**Fallback tanpa JS:** keempat segmen ditampilkan sebagai empat paragraf statis `<h3>` + 2–3 kalimat; tautan "Tulis pesan" memakai `mailto:` dengan subjek yang sesuai.
**Teknis:** `data-nsd-interaction="role-match"`; hasil di `aria-live="polite"`; navigasi panah antar radio; fokus tidak berpindah otomatis.
**Isi (harus dari Anda):** teks "yang dibutuhkan" dan pemetaan proyek↔segmen adalah konten faktual tentang kemampuan Anda, tidak saya karang. Lihat 9.
 
### 4.5 Jejak (pengalaman & pendidikan)
 
Dua kolom: tahun/periode di kiri (mono, `muted`), peran + organisasi + satu kalimat di kanan. Garis vertikal dan titik timeline lama dihapus; pemisah = garis horizontal 1 px antar baris. Ini perangkat yang berbeda dari ledger proyek: tidak ada panah/bukaan, hanya baca.
 
### 4.6 Kontak
 
- Satu kolom lebar (maks 640 px). Kiri/atas: pesan terisi dari interaksi. Di bawahnya tiga cara: **Kirim pesan**, **Salin email**, **Buka aplikasi email** (satu primer, dua sekunder bergaya teks).
- Status formulir: sukses hanya bila server mengembalikan 2xx. 404/jaringan = galat dengan teks "Pesan belum terkirim. Tulis langsung ke [email]" dan tautan `mailto:` yang membawa isi pesan.
- Medan: Nama, Email, Pesan (min 10 karakter). Pesan galat per kolom, ditempel di bawah kolom, `aria-describedby`, `aria-invalid`.
- Tautan GitHub dan LinkedIn di sini, dengan teks tertulis (`github.com/[username]`), bukan hanya ikon.
### 4.7 Navigasi & footer
 
- Bar atas **tidak sticky** di ponsel; di desktop satu baris tautan tertulis. Tanpa pil melingkar, tanpa `backdrop-filter`.
- Footer satu baris: `© [tahun] Azka Marta Viqar`. Hapus "Dibangun dengan React…" dan "Tekan Ctrl+K".
---
 
## 5. Sistem desain (token)
 
**Hue merek:** hijau, OKLCH ≈ hue 160–165 (dari satu-satunya warna identitas di kode lama, `--emerald`). `action.primary` = langkah pada skala itu → lolos aturan "aksen dari hue merek".
 
### 5.1 Warna
 
Rasio kontras **dihitung** dengan rumus WCAG 2.x di sesi ini (bukan taksiran).
 
**Terang (default)**
 
| Token | Nilai | Pasangan teks | Rasio |
|---|---|---|---|
| `surface.base` | `#F3F4EE` | `text.primary` `#10140F` | 16.82 |
| | | `text.secondary` `#3A4136` | 9.54 |
| | | `text.muted` `#566050` | 5.96 |
| | | `action.primary` (sebagai teks/tautan) `#0B5D3B` | 7.18 |
| `surface.sunken` | `#E6E9DD` | `text.primary` | 15.11 |
| | | `text.muted` | 5.36 |
| `action.primary` | `#0B5D3B` | `on-action` `#F3F4EE` | 7.18 |
| `field.signal` (bidang hijau) | `#3DDC97` | `#10140F` | 10.52 |
| `border.subtle` | `#D5D9CB` | dekoratif, bukan satu-satunya pembawa makna | n/a |
| `border.strong` (garis kontrol) | `#7A8475` | terhadap `surface.base` | 3.53 (≥ 3:1) |
| `status.warn` (teks) | `#8A4B00` | di `surface.base` | 6.15 |
 
**Gelap (palet terpisah, bukan inversi)**
 
| Token | Nilai | Pasangan | Rasio |
|---|---|---|---|
| `surface.base` | `#0D120E` | `text.primary` `#E8ECE0` | 15.77 |
| | | `text.secondary` `#B4BCA9` | 9.65 |
| | | `text.muted` `#8E9784` | 6.23 |
| | | `action.primary` `#5BE3A4` | 11.68 |
| `surface.sunken` | `#1A211B` | `text.primary` | 13.71 |
| | | `text.muted` | 5.41 |
| `on-action` | `#0D120E` | di atas `#5BE3A4` | 11.68 |
| `border.strong` | `#5C6656` | di `surface.base` | 3.14 |
| `status.warn` | `#F0B35A` | di `surface.base` | 10.18 |
 
Netral semuanya ditarik sedikit ke hijau (hue ≈ 120–140°, chroma rendah), bukan abu murni. Proporsi 60/30/10: kertas 60 · tinta + garis 30 · hijau 10 (hanya satu bidang besar dan tautan/aksi).
`field.signal` dipakai **hanya** di bagian 2 dan tidak dipakai sebagai latar teks kecil di tempat lain.
 
Dilarang: gradien apa pun, `box-shadow` berwarna, glow, hijau neon di atas hitam.
 
### 5.2 Tipografi
 
| Peran | Keluarga | Bobot | Catatan |
|---|---|---|---|
| Tampilan & judul | **Familjen Grotesk** | 600–700 | Nama poster, judul bagian. Tanpa gradient teks |
| Isi | Familjen Grotesk | 400–500 | Satu keluarga agar tidak bertabrakan dengan sans lain |
| Data/kode | **JetBrains Mono** | 400–500 | Hanya angka tahun, URL, keluaran terminal, nomor bagian. Dipertahankan demi kontinuitas dengan situs lama |
 
Alasan meninggalkan Inter: Inter adalah default; di sini ia tidak dipilih berdasar atribut. **[belum diverifikasi]** Cek cakupan glyph Latin-Indonesia dan tampilan di Android sebelum final; cadangan: `system-ui, 'Segoe UI', Roboto, sans-serif`. Unduh dua keluarga ini dengan `font-display: swap`, subset Latin, dan *preload* satu file bobot 600.
 
**Skala (fluid, rasio ≈ 1.25, dasar isi 17 px untuk keterbacaan ponsel):**
 
| Token | Ukuran | Tinggi baris | Pelacakan |
|---|---|---|---|
| `display.poster` | `clamp(64px, 17vw, 240px)` | 0.88 | −0.04em |
| `h2` | `clamp(30px, 5vw, 48px)` | 1.1 | −0.02em |
| `h3` | `clamp(20px, 2.4vw, 24px)` | 1.25 | −0.01em |
| `body` | 17px | 1.6 | 0 |
| `small` | 14px | 1.5 | 0.005em |
| `mono` | 13px | 1.5 | 0 |
 
Panjang baris isi maksimum 62ch. Judul bagian memakai kalimat deklaratif pendek (tanpa eyebrow `01 / …`).
 
### 5.3 Ruang, bentuk, ukuran
 
- Satuan dasar **6 px** (bukan 4/8 starter), bergerak 6 · 12 · 18 · 30 · 48 · 78 · 120. Ritme antar bagian bervariasi (padat di Proyek, longgar di Pembuka dan Kontak).
- Kontainer 1120 px; padding sisi 20 px (ponsel) / 40 px (desktop).
- Radius: `control` 4 px, `field` 0 px (bidang hijau penuh-lebar tanpa sudut), tidak ada 12/16 px.
- Tinggi kontrol 44 px (target sentuh), 48 px untuk tombol primer.
- Border 1 px `border.subtle` untuk pemisah, 1.5 px `border.strong` untuk kontrol (input, radio).
- Bayangan: **tidak ada**. Hierarki dibuat dari garis, jarak, dan bidang.
### 5.4 Gerak
 
Anggaran gerak R2: hanya (a) garis peta digambar ulang 220 ms, (b) `details` membuka 180 ms (tinggi), (c) perpindahan warna 120 ms pada hover/fokus. Semua `transform`/`opacity` atau properti tunggal. `prefers-reduced-motion: reduce` → semuanya instan. Tanpa animasi masuk saat gulir, tanpa titik berdenyut, tanpa spotlight.
 
### 5.5 Komponen (matriks status)
 
| Komponen | Default | Hover | Fokus | Aktif | Nonaktif/Galat |
|---|---|---|---|---|---|
| Tombol primer | `action.primary` + `on-action` | luminans −6% | cincin 3 px `action.primary`, offset 2 px | turun 1 px | nonaktif: `surface.sunken` + `text.muted`, label berubah "Mengirim…" |
| Tombol teks | teks `action.primary`, garis bawah 1 px | garis bawah 2 px | cincin sama | n/a | n/a |
| Segmen pilihan (radio) | garis 1.5 px, label | garis `action.primary` | cincin | terpilih: isi `action.primary`, teks `on-action` | n/a |
| Baris proyek (`summary`) | judul + panah | latar `surface.sunken` | cincin | terbuka: panah memutar 90° | n/a |
| Input/textarea | garis 1.5 px | garis `text.secondary` | cincin | n/a | galat: garis `status.warn` + ikon + teks di bawah |
| Tautan | `action.primary`, garis bawah | garis bawah tebal | cincin | n/a | n/a |
 
Elemen asli lebih dulu: `<details>`, `<input type="radio">`, `<button>`, `<a>`. Hanya peta kecocokan yang butuh skrip.
 
---
 
## 6. Konten & copy
 
- **Bahasa:** Indonesia, nada "saya", kalimat pendek. Tombol = kata kerja + objek (`Tulis pesan`, `Salin email`, `Buka kode sumber`).
- **Kata dilarang:** inovatif, solusi, passionate, terdepan, seamless, "membawa ke level berikutnya", "siap berkolaborasi" tanpa konteks.
- **Status (opsional, hanya bila benar):** `Mencari magang mulai [bulan tahun]`. Teks, tanpa titik hijau berdenyut.
- **Galat:** katakan apa yang terjadi dan apa yang bisa dilakukan. Contoh: `Pesan belum terkirim. Periksa sambungan, atau tulis langsung ke [email].`
- **Potong 30%**: hapus subjudul "Klik salah satu kartu untuk membaca…", "Biasanya membalas dalam 1×24 jam", "Formulir di samping…", semua frasa yang menerangkan UI.
---
 
## 7. Aksesibilitas (lantai di semua register)
 
- WCAG 2.2 AA; semua pasangan teks di bagian 5.1 sudah ≥ 4.5:1, kontrol ≥ 3:1.
- Urutan fokus = urutan visual. Cincin fokus selalu terlihat (tidak `outline: none` tanpa pengganti).
- Target sentuh ≥ 44×44 px, jarak antar target ≥ 8 px.
- Hasil interaksi diumumkan lewat `aria-live="polite"`; peta SVG punya `<title>` dan deskripsi teks setara (daftar bersarang tersembunyi secara visual tetapi tersedia bagi pembaca layar).
- Warna tidak membawa makna sendirian: galat = ikon + teks; pilihan terpilih = isi + tanda centang.
- `prefers-reduced-motion`, `prefers-color-scheme`, dan `color-scheme` diset. `<html lang="id">` dipertahankan.
- Zoom 200% dan teks 150% tanpa pemotongan atau gulir horizontal.
---
 
## 8. Keputusan yang diambil dan alasannya
 
| Keputusan | Alasan | Biaya |
|---|---|---|
| Terang default | Dibaca di luar ruangan; membedakan dari tumpukan portofolio gelap | Palet gelap tetap harus dibangun terpisah |
| Hapus palet perintah Ctrl+K | Empat tujuan navigasi tidak butuh pencarian; nol nilai di ponsel | Pengguna keyboard yang suka Ctrl+K kehilangan pintasan. Bisa kembali di v2 bila proyek bertambah > 8 |
| Hapus modal | Memecahkan jebakan fokus dan interaksi bersarang; konteks tetap di halaman | Baris terbuka membuat halaman lebih panjang |
| Tidak ada foto | Tidak ada foto lisensi; stok generik adalah slop | Halaman kurang "manusiawi". Pas foto Anda sendiri meredam ini |
| Satu keluarga huruf + mono | Konsistensi dan berat unduh | Kurang kontras antar judul dan isi, diselesaikan dengan ukuran dan bobot |
| Satu CTA di hero | Tiga CTA setara membuat pengunjung tidak memilih | Tautan proyek dan kontak hanya lewat nav dan interaksi |
 
**Alternatif satu register ke atas (R3), ringkas:** tiap bagian diberi satu warna latar penuh berbeda dari skala hijau yang sama, nama poster diganti tipe terpotong yang bergerak mengikuti gulir. Lebih berkesan, tetapi memerlukan anggaran gerak besar dan pengujian ponsel kelas bawah. Tidak direkomendasikan untuk audiens yang memutuskan dalam 60 detik.
 
---
 
## 9. Konten yang harus Anda pasok / Usulan untuk dikonfirmasi
 
**Harus dipasok (tidak boleh saya karang):**
- Kalimat pitch pembuka dan 2–3 kalimat profil.
- Teks "yang dibutuhkan" untuk empat segmen dan pemetaan segmen → proyek.
- Hasil nyata tiap proyek: apa yang bisa Anda buktikan (uptime nyata? jumlah pengguna? ukuran bundel yang diukur?). Tanpa data nyata, bagian itu memakai label **contoh** atau dihilangkan.
- Daftar pengalaman dan pendidikan (peran, organisasi, periode, satu kalimat).
- Username GitHub/LinkedIn, email final, bulan mulai magang jika dicantumkan.
- Opsional: satu pas foto, satu `og:image` 1200×630.
**Usulan untuk dikonfirmasi** (ditandai `data-nsd-proposed` dan dengan kata "usulan" di halaman sampai Anda setuju):
- "Biasanya membalas dalam 1×24 jam."
- Status "Mencari magang mulai …".
- Empat segmen kebutuhan pada pemilih (Anda mungkin tidak ingin freelance).
- Penghapusan Ctrl+K.
---
 
## 10. Review of record (10 baris)
 
1. **Gerbang 0 (skrip):** `slop_lint.py`, `contrast.py`, `shoot.py` **tidak dijalankan** karena skrip tidak ada di lingkungan ini. **[belum diverifikasi]** Jalankan pada build.
2. **Kontras:** semua pasangan di 5.1 dihitung dengan rumus WCAG 2.x di sesi ini; lulus AA. APCA **tidak** dihitung.
3. **Dihapus dan terdokumentasi:** gradient teks, glow, grid, spotlight, bento, kartu dalam kartu, kartu kode palsu, pill berdenyut.
4. **Tanda slop yang bisa muncul lagi:** bidang hijau penuh-lebar bisa terbaca "gaya startup" bila ditambah ikon dan kartu. Larangannya: tidak ada kartu atau ikon di dalam bidang itu.
5. **Hue aksen:** ≈ 160° = hue merek lama (emerald). Tidak ada biru/indigo/ungu.
6. **Pasar:** `Market:` adalah dugaan, bukan ukuran **[belum diverifikasi]**; departure (terang, tipe poster, tanpa kartu) perlu diuji terhadap 3–4 portofolio nyata.
7. **Konten jujur:** semua angka lama dihapus atau diberi label contoh; janji balasan 1×24 jam menjadi usulan.
8. **Bug fungsional yang ditemukan di kode lama:** sukses palsu pada 404, interaktif bersarang, modal tanpa jebakan fokus (bagian 1.2).
9. **Skor kerajinan (Gate 14):** tidak dapat dinilai tanpa render. Tidak ada angka yang saya klaim.
10. **Langkah berikutnya:** pasok konten (bagian 9) → profilkan pasar → bangun → `shoot.py` + `crit_board.py` → perbaiki dua sumbu terlemah.
---
 
## 11. Peta file lama → baru (untuk implementasi)
 
| File lama | Nasib |
|---|---|
| `App.tsx` | Dipecah: `Hero`, `RoleMatch`, `ProjectLedger`, `Experience`, `Contact`. Hapus `handleSpotlightMove`, `ambient-*` |
| `Navbar.tsx` | Sederhanakan; hapus `.kbd`, tombol palet, `backdrop-filter` |
| `CommandPalette.tsx` | Dihapus (v1) |
| `ProjectModal.tsx` | Dihapus; isinya pindah ke `<details>` di `ProjectLedger` |
| `ProjectPreview.tsx` | Diganti `ProjectSpecimen` dengan label "contoh" atau data nyata |
| `ContactSection.tsx` | Pertahankan logika validasi; perbaiki status 404; terima templat pesan dari `RoleMatch`; hapus copy implementasi |
| `global.css` | Ditulis ulang dari token bagian 5; tidak ada kelas lama yang dipakai ulang |
| `index.html` | Tambah `theme-color` (terang & gelap), `color-scheme`, `og:image`, favicon nyata; ganti font ke Familjen Grotesk + JetBrains Mono |
| `data/portfolio.ts` | **Tidak diunggah**, jadi isinya tidak saya audit. Tambah bidang `matchesRoles`, `proof`, dan `isSample` per proyek |
 