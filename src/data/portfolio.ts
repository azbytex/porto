export type RoleId = 'frontend' | 'backend' | 'fullstack' | 'freelance';

export interface RoleMatchOption {
  id: RoleId;
  label: string;
  topProjectIds: [string, string];
  proofSentence: string;
  messageTemplate: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  matchesRoles: RoleId[];
  summary: string;
  problem: string;
  approach: string;
  highlights: string[];
  proof: string;
  isSample: boolean;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  description: string;
}

export const portfolioData = {
  profile: {
    name: 'Azka Marta Viqar',
    nameLine1: 'Azka Marta',
    nameLine2: 'Viqar',
    handle: 'azbytex',
    university: 'Universitas Komputer Indonesia (UNIKOM)',
    major: 'S1 Sistem Informasi',
    location: 'Bandung · Belitung, Indonesia',
    pitch:
      'Mahasiswa tingkat pertama S1 Sistem Informasi di UNIKOM Bandung dan pengembang web & mobile yang membangun sistem end-to-end dari basis data hingga antarmuka.',
    bio: 'Berpengalaman di PHP, Laravel, JavaScript, TypeScript, React, Flutter/Dart, Python, Kotlin, dan Android Studio, termasuk membangun portal berita perusahaan, sistem kasir (POS), serta sistem manajemen servis perangkat IT.',
    bioExtended:
      'Berbekal latar belakang Rekayasa Perangkat Lunak dari SMK Negeri 1 Tanjung Pandan, pengalaman kerja sebagai Web Developer di CV Putra Jaya Globalindo, serta pengalaman berkompetisi di Lomba Kompetensi Siswa (LKS) Nasional bidang Web Technology, saya terbiasa memecahkan masalah teknis di bawah tekanan dan merancang perangkat lunak yang membantu operasional bisnis berjalan lebih efisien.',
    email: 'azkamv4@gmail.com',
    phone: '+62 853-7744-6541',
    githubHandle: 'github.com/azbytex',
    githubUrl: 'https://github.com/azbytex',
    githubReposUrl: 'https://github.com/azbytex?tab=repositories',
    instagramHandle: 'instagram.com/zkaraa___',
    instagramUrl: 'https://instagram.com/zkaraa___',
    cvPath: '/Azka-Marta-Viqar_CV.pdf',
    cvDownloadName: 'Azka Marta Viqar_CV.pdf',
  },
  roleOptions: [] satisfies RoleMatchOption[],
  projects: [
    {
      id: 'slonest',
      number: '01',
      title: 'Slonest — Digital Wellbeing PWA',
      category: 'PWA / Real-time',
      year: '2026',
      matchesRoles: ['frontend', 'backend', 'fullstack'],
      summary:
        'Aplikasi PWA dua layar untuk Ibu dan anak (6–12 tahun) yang mengajak anak jeda dari layar menuju eksplorasi dunia nyata lewat Socket.IO, YOLOv8n, cerita AI, dan Buku Kenangan.',
      problem:
        'Membatasi waktu layar anak sering memicu penolakan ketika kontrol terasa sepihak dan tidak memberi kegiatan pengganti.',
      approach:
        'Menghubungkan perangkat Ibu dan anak secara real-time melalui Socket.IO, dipadukan deteksi objek YOLOv8n, cerita AI, serta Buku Kenangan.',
      highlights: [
        'Sinkronisasi dua layar secara real-time antara perangkat orang tua dan anak.',
        'Integrasi deteksi objek YOLOv8n serta cerita AI untuk misi eksplorasi.',
      ],
      proof: 'Repositori frontend tersedia publik di GitHub sebagai aplikasi PWA.',
      isSample: true,
      stack: ['JavaScript', 'PWA', 'Socket.IO', 'YOLOv8n'],
      repoUrl: 'https://github.com/azbytex/slonest_frontend',
    },
    {
      id: 'fotokan',
      number: '02',
      title: 'Fotokan — PhotoBooth Online',
      category: 'Web App',
      year: '2026',
      matchesRoles: ['frontend', 'freelance'],
      summary:
        'Photobooth online di browser untuk foto sendiri atau berdua dari perangkat masing-masing, lengkap dengan kamera live, timer, mode cermin, dan unduhan strip foto.',
      problem:
        'Mengambil foto bergaya photobooth bersama teman dari jarak jauh sulit dilakukan tanpa aplikasi tambahan atau studio fisik.',
      approach:
        'Membangun kontrol kamera depan/belakang, mode cermin, timer 3/5/10 detik dengan efek flash dan suara shutter, serta ekspor strip dan kolase.',
      highlights: [
        'Kamera live depan/belakang, mode cermin, serta timer 3, 5, atau 10 detik.',
        'Layout strip 2, 3, 4, 6 foto serta kolase 2 × 2 dan 2 × 3 siap unduh.',
      ],
      proof: 'Kode sumber TypeScript dipublikasikan di GitHub beserta panduan fitur.',
      isSample: false,
      stack: ['TypeScript', 'Camera API', 'HTML5 Canvas'],
      repoUrl: 'https://github.com/azbytex/Fotokan-PhotoBooth-Online',
    },
    {
      id: 'xvoid',
      number: '03',
      title: 'X-Void Hub — Web Platform',
      category: 'Web Hub',
      year: '2026',
      matchesRoles: ['backend', 'fullstack', 'freelance'],
      summary:
        'Web hub resmi dan platform terpusat untuk ekosistem X-Void di bidang intelligence, OSINT, security, dan tooling berbasis Python.',
      problem:
        'Beragam utilitas dan informasi dalam ekosistem X-Void memerlukan satu pintu masuk web yang ringkas dan mudah diakses.',
      approach:
        'Menyiapkan portal web terpusat berbasis Python yang dapat langsung dibuka melalui tautan publik.',
      highlights: [
        'Portal terpusat untuk ekosistem X-Void (Intelligence, OSINT, Security).',
        'Sudah tayang langsung melalui tautan publik xvoid-hub.vercel.app.',
      ],
      proof: 'Tayang langsung di xvoid-hub.vercel.app dan tersedia di GitHub.',
      isSample: false,
      stack: ['Python', 'Web Platform', 'OSINT / Security'],
      repoUrl: 'https://github.com/azbytex/project-xvoid',
      liveUrl: 'https://xvoid-hub.vercel.app/',
    },
    {
      id: 'vision-app',
      number: '04',
      title: 'Vision App — Camera Tracking Automation',
      category: 'Android / Kotlin',
      year: '2026',
      matchesRoles: ['fullstack'],
      summary:
        'Aplikasi Android berbasis Kotlin untuk otomasi pelacakan kamera (Camera Tracking Automation) secara langsung di perangkat mobile.',
      problem:
        'Pelacakan kamera secara manual sering tidak konsisten ketika kamera perlu mengikuti pergerakan objek secara terus-menerus.',
      approach:
        'Mengimplementasikan otomasi pelacakan kamera secara native di Android menggunakan Kotlin.',
      highlights: [
        'Dibangun secara native di Android dengan bahasa Kotlin.',
        'Fokus pada alur otomasi pelacakan kamera secara langsung.',
      ],
      proof: 'Repositori proyek Android Kotlin dipublikasikan di GitHub.',
      isSample: true,
      stack: ['Kotlin', 'Android', 'Camera Tracking'],
      repoUrl: 'https://github.com/azbytex/vision_app',
    },
  ] satisfies ProjectItem[],
  otherRepos: [
    {
      name: 'Coffee Shop POS',
      tag: 'PHP · Laravel',
      description: 'Aplikasi kasir untuk pencatatan transaksi penjualan kedai kopi.',
      url: 'https://github.com/azbytex?tab=repositories',
    },
    {
      name: 'IT Service System',
      tag: 'PHP · Fullstack',
      description: 'Manajemen servis perangkat IT, status perbaikan, & faktur otomatis.',
      url: 'https://github.com/azbytex?tab=repositories',
    },
    {
      name: 'Local News Portal',
      tag: 'Web Developer',
      description: 'Portal berita lokal untuk publikasi dan pengelolaan konten berita.',
      url: 'https://github.com/azbytex?tab=repositories',
    },
    {
      name: 'Education Mesozoic',
      tag: 'HTML · Edukasi',
      description: 'Website informasi edukatif bertema era Mesozoikum.',
      url: 'https://github.com/azbytex/Education-Website-Mesozoic',
    },
    {
      name: 'telurasin',
      tag: 'Web · UMKM',
      description: 'Etalase pemesanan telur asin berbasis web secara online.',
      url: 'https://github.com/azbytex/telurasin',
    },
    {
      name: 'cherry-update',
      tag: 'Release · App',
      description: 'Distribusi rilis pembaruan otomatis dan paket aplikasi Cherry.',
      url: 'https://github.com/azbytex/cherry-update',
    },
  ],
  experiences: [
    {
      period: '2026 — Sekarang',
      role: 'Mahasiswa S1 Sistem Informasi',
      org: 'Universitas Komputer Indonesia (UNIKOM), Bandung, Jawa Barat',
      description:
        'Mahasiswa tingkat pertama Program Studi S1 Sistem Informasi dengan fokus pada rekayasa aplikasi web & mobile, basis data, serta UI/UX.',
    },
    {
      period: 'Nov 2025 — Feb 2026',
      role: 'Web Developer',
      org: 'CV Putra Jaya Globalindo, Belitung, Kepulauan Bangka Belitung',
      description:
        'Merancang dan membangun portal berita perusahaan, mengikuti pelatihan langsung operasional serta manajemen server, dan mendukung operasional harian bersama pengembangan teknis.',
    },
    {
      period: '2023 — 2026',
      role: 'Rekayasa Perangkat Lunak',
      org: 'SMK Negeri 1 Tanjung Pandan, Belitung · Peserta LKS Nasional Web Technology',
      description:
        'Menempuh jurusan Rekayasa Perangkat Lunak dan mewakili sekolah pada Lomba Kompetensi Siswa (LKS) Nasional bidang Web Technology; membangun sistem POS kedai kopi, portal berita lokal, dan sistem manajemen servis perangkat IT.',
    },
  ] satisfies ExperienceItem[],
};
