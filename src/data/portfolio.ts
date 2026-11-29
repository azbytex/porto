export type RoleId = 'frontend' | 'backend' | 'fullstack' | 'freelance';
export type SignalColorKey = 'amber' | 'teal' | 'lime' | 'hijau';

export interface RoleMatchOption {
  id: RoleId;
  label: string;
  color: SignalColorKey;
  signalHex: string;
  needs: string[];
  matchedProjectIds: string[];
  proofSummary: string[];
  stackSentence: string;
  messageTemplate: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  color: SignalColorKey;
  signalHex: string;
  accentLight: string;
  accentDark: string;
  matchesRoles: RoleId[];
  summary: string;
  problem: string;
  approach: string;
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
  active?: boolean;
}

export const SIGNAL_COLORS: Record<SignalColorKey, string> = {
  hijau: '#4CE3A0',
  teal: '#56D2DF',
  lime: '#BBE26E',
  amber: '#F1BA4B',
};

export const portfolioData = {
  profile: {
    name: 'Azka Marta Viqar',
    posterLine1: 'AZKA MARTA',
    posterLine2: 'VIQAR',
    handle: 'azbytex',
    pitch:
      'Mahasiswa S1 Sistem Informasi di UNIKOM Bandung yang membangun aplikasi web, PWA, dan otomasi perangkat lunak.',
    bio: 'Saya mengerjakan produk dari antarmuka hingga integrasi data. Saat ini mendalami JavaScript, TypeScript, React, Flutter/Dart, PHP/Laravel, Python, dan Kotlin melalui repositori terbuka di GitHub.',
    statusProposal: 'Usulan status: terbuka untuk magang atau kolaborasi proyek mulai semester ini.',
    location: 'Bandung, Indonesia',
    email: 'azkamv4@gmail.com',
    githubHandle: 'github.com/azbytex',
    githubUrl: 'https://github.com/azbytex',
    instagramHandle: 'instagram.com/zkaraa___',
    instagramUrl: 'https://instagram.com/zkaraa___',
  },
  roleOptions: [
    {
      id: 'frontend',
      label: 'Magang Frontend',
      color: 'amber',
      signalHex: SIGNAL_COLORS.amber,
      needs: [
        'Antarmuka web responsif dengan HTML, CSS, JavaScript, dan TypeScript',
        'Interaksi langsung di browser seperti kamera, canvas, dan kontrol media',
        'Struktur komponen rapi yang nyaman dipakai di layar ponsel',
      ],
      matchedProjectIds: ['fotokan', 'slonest'],
      proofSummary: [
        'Fotokan — Studio photobooth berbasis browser (TypeScript, Camera API, Canvas)',
        'Slonest — PWA dua layar dengan alur interaksi orang tua dan anak',
      ],
      stackSentence:
        'Tumpukan relevan: HTML5, CSS3, JavaScript, TypeScript, React, Figma, dan Flutter/Dart.',
      messageTemplate:
        'Halo Azka, saya mencari kandidat Magang Frontend dan tertarik melihat proyek Fotokan serta Slonest.',
    },
    {
      id: 'backend',
      label: 'Magang Backend / API',
      color: 'teal',
      signalHex: SIGNAL_COLORS.teal,
      needs: [
        'Sinkronisasi real-time antar perangkat dan pengelolaan alur data',
        'Layanan web atau skrip otomasi dengan Python, Node.js, atau PHP/Laravel',
        'Integrasi model visi komputer serta deployment yang siap diakses',
      ],
      matchedProjectIds: ['slonest', 'xvoid'],
      proofSummary: [
        'Slonest — Sinkronisasi dua layar lewat Socket.IO dan integrasi YOLOv8n',
        'X-Void Hub — Platform web Python yang terpasang di xvoid-hub.vercel.app',
      ],
      stackSentence:
        'Tumpukan relevan: Node.js, Socket.IO, Python, PHP, Laravel, dan REST API.',
      messageTemplate:
        'Halo Azka, saya mencari kandidat Magang Backend / API dan ingin berdiskusi tentang Slonest serta X-Void Hub.',
    },
    {
      id: 'fullstack',
      label: 'Magang Fullstack',
      color: 'lime',
      signalHex: SIGNAL_COLORS.lime,
      needs: [
        'Menghubungkan antarmuka pengguna dengan logika server atau real-time',
        'Memahami siklus lengkap dari perancangan sistem hingga rilis online',
        'Fleksibel membangun solusi lintas web dan perangkat mobile',
      ],
      matchedProjectIds: ['slonest', 'xvoid', 'vision-app'],
      proofSummary: [
        'Slonest — PWA penuh untuk Ibu dan anak dengan Socket.IO & cerita AI',
        'X-Void Hub — Web hub terpusat untuk ekosistem tools X-Void',
        'Vision App — Aplikasi Android Kotlin untuk otomasi pelacakan kamera',
      ],
      stackSentence:
        'Tumpukan relevan: JavaScript, TypeScript, React, Node.js, Python, PHP/Laravel, dan Kotlin.',
      messageTemplate:
        'Halo Azka, kami membuka posisi Magang Fullstack dan tertarik pada proyek Slonest, X-Void Hub, serta Vision App.',
    },
    {
      id: 'freelance',
      label: 'Proyek web (freelance)',
      color: 'hijau',
      signalHex: SIGNAL_COLORS.hijau,
      needs: [
        'Website atau aplikasi web yang langsung bisa dicoba oleh pengguna',
        'Tampilan bersih yang terbaca baik di ponsel maupun desktop',
        'Alur pengerjaan terstruktur dari rancangan Figma hingga tayang',
      ],
      matchedProjectIds: ['fotokan', 'xvoid'],
      proofSummary: [
        'Fotokan — Pengalaman web interaktif dengan ekspor strip foto siap unduh',
        'X-Void Hub — Portal web ringkas yang langsung tayang online',
      ],
      stackSentence:
        'Tumpukan relevan: HTML5, CSS3, JavaScript, TypeScript, React, Figma, dan Laravel.',
      messageTemplate:
        'Halo Azka, saya ingin berdiskusi mengenai pembuatan proyek web dan tertarik pada Fotokan serta X-Void Hub.',
    },
  ] satisfies RoleMatchOption[],
  projects: [
    {
      id: 'slonest',
      number: '01',
      title: 'Slonest — Digital Wellbeing PWA',
      category: 'PWA / Real-time',
      year: '2026',
      color: 'teal',
      signalHex: SIGNAL_COLORS.teal,
      accentLight: '#007481',
      accentDark: '#AED4D9',
      matchesRoles: ['frontend', 'backend', 'fullstack'],
      summary:
        'Aplikasi PWA dua layar untuk Ibu dan anak (6–12 tahun) yang mengajak anak jeda dari layar menuju eksplorasi dunia nyata.',
      problem:
        'Membatasi waktu layar anak sering memicu penolakan ketika kontrol terasa sepihak dan tidak memberi kegiatan pengganti.',
      approach:
        'Menghubungkan perangkat Ibu dan anak secara real-time memakai Socket.IO, dipadukan deteksi objek YOLOv8n, cerita AI, serta Buku Kenangan.',
      proof:
        'Repositori frontend tersedia publik di GitHub sebagai aplikasi Progressive Web App (PWA) dua layar.',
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
      color: 'amber',
      signalHex: SIGNAL_COLORS.amber,
      accentLight: '#8C5700',
      accentDark: '#DEC9A7',
      matchesRoles: ['frontend', 'freelance'],
      summary:
        'Photobooth online di browser untuk foto sendiri atau berdua dari perangkat masing-masing, lalu mengunduh strip foto.',
      problem:
        'Mengambil foto bergaya photobooth bersama teman dari jarak jauh sulit dilakukan tanpa aplikasi tambahan atau studio fisik.',
      approach:
        'Membangun kontrol kamera depan/belakang, mode cermin, timer 3/5/10 detik dengan efek flash dan suara shutter, serta ekspor strip dan kolase 2×2 / 2×3.',
      proof:
        'Kode sumber TypeScript dipublikasikan di GitHub beserta dokumentasi fitur lengkap di README.',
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
      color: 'lime',
      signalHex: SIGNAL_COLORS.lime,
      accentLight: '#507000',
      accentDark: '#C4D3AC',
      matchesRoles: ['backend', 'fullstack', 'freelance'],
      summary:
        'Web hub resmi dan platform terpusat untuk ekosistem X-Void di bidang intelligence, OSINT, security, dan tooling.',
      problem:
        'Beragam utilitas dan informasi dalam ekosistem X-Void memerlukan satu pintu masuk web yang ringkas dan mudah diakses.',
      approach:
        'Menyiapkan portal terpusat berbasis Python dan web yang dapat langsung dibuka melalui tautan publik.',
      proof:
        'Sudah tayang langsung di xvoid-hub.vercel.app dan kode sumbernya tersedia di repositori GitHub.',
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
      color: 'hijau',
      signalHex: SIGNAL_COLORS.hijau,
      accentLight: '#007C47',
      accentDark: '#ADD8C1',
      matchesRoles: ['fullstack'],
      summary:
        'Aplikasi Android berbasis Kotlin untuk otomasi pelacakan kamera (Camera Tracking Automation).',
      problem:
        'Pelacakan kamera secara manual sering tidak konsisten ketika kamera perlu mengikuti pergerakan objek secara terus-menerus.',
      approach:
        'Mengimplementasikan otomasi pelacakan kamera secara native di Android menggunakan Kotlin.',
      proof:
        'Repositori proyek Android Kotlin dipublikasikan di GitHub untuk pengembangan berkelanjutan.',
      isSample: true,
      stack: ['Kotlin', 'Android', 'Camera Tracking'],
      repoUrl: 'https://github.com/azbytex/vision_app',
    },
  ] satisfies ProjectItem[],
  experiences: [
    {
      period: 'Aktif Sekarang',
      role: 'Mahasiswa S1 Sistem Informasi',
      org: 'Universitas Komputer Indonesia (UNIKOM), Bandung',
      description:
        'Menjalani studi S1 Sistem Informasi dengan fokus pada analisis sistem, perancangan antarmuka, basis data, dan pengembangan perangkat lunak.',
      active: true,
    },
    {
      period: '2022 — Sekarang',
      role: 'Pengembang Proyek Mandiri (@azbytex)',
      org: 'GitHub',
      description:
        'Membangun dan mempublikasikan proyek web, PWA, serta aplikasi mobile termasuk Slonest, Fotokan PhotoBooth Online, X-Void Hub, dan Vision App.',
    },
    {
      period: 'Berkelanjutan',
      role: 'Eksplorasi Lintas Platform',
      org: 'Web, Flutter/Dart, PHP/Laravel, Python',
      description:
        'Memperdalam pengembangan frontend berbasis JavaScript/TypeScript serta aplikasi mobile menggunakan Flutter dan Dart.',
    },
  ] satisfies ExperienceItem[],
};
