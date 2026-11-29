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
    location: 'Bandung, Indonesia',
    pitch:
      'Mahasiswa S1 Sistem Informasi di UNIKOM Bandung yang membangun aplikasi web, PWA, dan otomasi perangkat lunak.',
    bio: 'Saya mengerjakan produk dari perancangan antarmuka hingga integrasi data dengan JavaScript, TypeScript, React, Flutter/Dart, PHP/Laravel, Python, dan Kotlin.',
    bioExtended:
      'Berpegang pada prinsip "everyone has a chance", saya terbiasa mengubah ide menjadi produk nyata yang bisa langsung dicoba—mulai dari perancangan UI di Figma, pengembangan frontend responsif, sinkronisasi real-time lewat Socket.IO, hingga eksplorasi computer vision dan aplikasi Android native. Di luar perkuliahan, saya aktif merawat berbagai eksperimen dan proyek open-source di GitHub.',
    email: 'azkamv4@gmail.com',
    githubHandle: 'github.com/azbytex',
    githubUrl: 'https://github.com/azbytex',
    githubReposUrl: 'https://github.com/azbytex?tab=repositories',
    instagramHandle: 'instagram.com/zkaraa___',
    instagramUrl: 'https://instagram.com/zkaraa___',
  },
  roleOptions: [
    {
      id: 'frontend',
      label: 'Magang Frontend',
      topProjectIds: ['fotokan', 'slonest'],
      proofSentence:
        'Untuk magang frontend: lihat Fotokan (TypeScript, Camera API, Canvas) dan Slonest (PWA dua layar).',
      messageTemplate:
        'Halo Azka, saya mencari kandidat Magang Frontend dan tertarik melihat proyek Fotokan serta Slonest.',
    },
    {
      id: 'backend',
      label: 'Magang Backend',
      topProjectIds: ['slonest', 'xvoid'],
      proofSentence:
        'Untuk magang backend: lihat Slonest (sinkronisasi Socket.IO & YOLOv8n) dan X-Void Hub (platform web Python).',
      messageTemplate:
        'Halo Azka, saya mencari kandidat Magang Backend dan ingin berdiskusi tentang Slonest serta X-Void Hub.',
    },
    {
      id: 'fullstack',
      label: 'Magang Fullstack',
      topProjectIds: ['slonest', 'xvoid'],
      proofSentence:
        'Untuk magang fullstack: lihat Slonest (PWA real-time penuh) dan X-Void Hub (layanan web terpusat).',
      messageTemplate:
        'Halo Azka, kami membuka posisi Magang Fullstack dan tertarik pada proyek Slonest serta X-Void Hub.',
    },
    {
      id: 'freelance',
      label: 'Proyek web',
      topProjectIds: ['fotokan', 'xvoid'],
      proofSentence:
        'Untuk proyek web: lihat Fotokan (aplikasi browser interaktif siap pakai) dan X-Void Hub (portal web aktif).',
      messageTemplate:
        'Halo Azka, saya ingin berdiskusi mengenai pembuatan proyek web dan tertarik melihat Fotokan serta X-Void Hub.',
    },
  ] satisfies RoleMatchOption[],
  projects: [
    {
      id: 'slonest',
      number: '01',
      title: 'Slonest — Digital Wellbeing PWA',
      category: 'PWA / Real-time',
      year: '2026',
      matchesRoles: ['frontend', 'backend', 'fullstack'],
      summary:
        'Aplikasi PWA dua layar untuk Ibu dan anak (6–12 tahun) yang mengajak anak jeda dari layar menuju eksplorasi dunia nyata.',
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
        'Photobooth online di browser untuk foto sendiri atau berdua dari perangkat masing-masing, lalu mengunduh strip foto.',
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
        'Web hub resmi dan platform terpusat untuk ekosistem X-Void di bidang intelligence, OSINT, security, dan tooling.',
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
        'Aplikasi Android berbasis Kotlin untuk otomasi pelacakan kamera (Camera Tracking Automation).',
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
      name: 'Education-Website-Mesozoic',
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
      description: 'Distribusi rilis pembaruan otomatis dan paket APK Cherry.',
      url: 'https://github.com/azbytex/cherry-update',
    },
  ],
  experiences: [
    {
      period: 'Aktif Sekarang',
      role: 'Mahasiswa S1 Sistem Informasi',
      org: 'Universitas Komputer Indonesia (UNIKOM), Bandung',
      description:
        'Menjalani studi S1 Sistem Informasi dengan fokus pada analisis sistem, perancangan antarmuka, basis data, dan pengembangan perangkat lunak.',
    },
    {
      period: '2022 — Sekarang',
      role: 'Pengembang Proyek Mandiri (@azbytex)',
      org: 'GitHub · 9 Repositori Publik',
      description:
        'Membangun dan mempublikasikan proyek web, PWA, serta aplikasi mobile termasuk Slonest, Fotokan PhotoBooth Online, X-Void Hub, dan Vision App.',
    },
    {
      period: 'Berkelanjutan',
      role: 'Eksplorasi Lintas Platform',
      org: 'Web, Flutter/Dart, PHP/Laravel, Python',
      description:
        'Memperdalam pengembangan frontend berbasis JavaScript/TypeScript serta aplikasi mobile menggunakan Flutter, Dart, dan Kotlin.',
    },
  ] satisfies ExperienceItem[],
};
