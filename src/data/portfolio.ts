export type ProjectCategory = 'Semua' | 'Fullstack' | 'Frontend' | 'Mobile & Automation';

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  description: string;
}

export interface TechGroup {
  label: string;
  items: string[];
}

export const portfolioData = {
  profile: {
    name: 'Azka Marta Viqar',
    initials: 'AM',
    handle: 'azbytex',
    role: 'Mahasiswa S1 Sistem Informasi · Software Developer',
    university: 'Universitas Komputer Indonesia (UNIKOM)',
    statusText: 'Terbuka untuk Kolaborasi & Peluang Proyek · Everyone has a chance',
    location: 'Bandung, Indonesia',
    email: 'azkamv4@gmail.com',
    headline: 'Membangun aplikasi web & produk digital yang rapi, cepat, dan berdampak.',
    subheadline:
      'Saya Azka Marta Viqar (azbytex), mahasiswa S1 Sistem Informasi di Universitas Komputer Indonesia (UNIKOM), Bandung. Aktif mengembangkan aplikasi web modern, PWA real-time, serta eksplorasi mobile dan otomasi perangkat lunak.',
    aboutTitle: 'Belajar lewat karya nyata, dari web hingga mobile.',
    aboutParagraph:
      'Sebagai mahasiswa S1 Sistem Informasi di UNIKOM Bandung, saya memadukan pemahaman sistem informasi dengan praktik rekayasa perangkat lunak modern. Saya terbiasa membangun antarmuka dengan HTML, CSS, JavaScript, TypeScript, dan React, serta memperluas kemampuan ke Flutter/Dart, PHP/Laravel, Python, dan Kotlin.',
    stats: [
      { value: '9+', label: 'Repositori Publik' },
      { value: 'UNIKOM', label: 'S1 Sistem Informasi' },
      { value: 'Bandung', label: 'Indonesia' },
    ],
    socials: {
      github: 'https://github.com/azbytex',
      instagram: 'https://instagram.com/zkaraa___',
    },
  },
  techStack: [
    {
      label: 'Frontend & Mobile',
      items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Flutter', 'Dart', 'Figma'],
    },
    {
      label: 'Backend & Bahasa',
      items: ['Node.js', 'PHP', 'Laravel', 'Python', 'Kotlin', 'Socket.IO'],
    },
    {
      label: 'Cloud & Tooling',
      items: ['Vercel', 'Git & GitHub', 'PWA', 'REST API'],
    },
  ] satisfies TechGroup[],
  projects: [
    {
      id: 'slonest',
      title: 'Slonest — Digital Wellbeing PWA',
      year: '2026',
      category: 'Fullstack',
      summary:
        'Aplikasi PWA dua layar untuk Ibu dan anak (6–12 tahun) yang mengajak anak jeda dari layar tanpa drama menuju eksplorasi dunia nyata.',
      problem:
        'Membatasi waktu layar anak sering memicu konflik karena intervensi terasa kaku dan kurang melibatkan interaksi positif antara orang tua dan anak.',
      solution:
        'Membangun pengalaman dua layar real-time yang menyinkronkan perangkat Ibu dan anak lewat Socket.IO, deteksi objek YOLOv8n, cerita AI interaktif, serta Buku Kenangan.',
      highlights: [
        'Sinkronisasi real-time dua layar antara perangkat orang tua dan anak menggunakan Socket.IO',
        'Integrasi computer vision (YOLOv8n) dan cerita AI untuk misi eksplorasi dunia nyata',
        'Dikemas sebagai Progressive Web App (PWA) agar ringan diakses langsung dari browser mobile',
      ],
      stack: ['JavaScript', 'PWA', 'Socket.IO', 'YOLOv8n'],
      repoUrl: 'https://github.com/azbytex/slonest_frontend',
    },
    {
      id: 'fotokan',
      title: 'Fotokan — PhotoBooth Online',
      year: '2026',
      category: 'Frontend',
      summary:
        'Aplikasi photobooth online berbasis web untuk foto sendiri atau berdua dengan teman dari perangkat masing-masing, lalu mengunduh hasilnya sebagai strip foto.',
      problem:
        'Mengabadikan momen ala photobooth bersama teman dari jarak jauh sulit dilakukan tanpa aplikasi berat atau perangkat studio khusus.',
      solution:
        'Merancang studio photobooth langsung di browser dengan kontrol kamera depan/belakang, mode cermin, timer 3/5/10 detik, efek flash, dan ekspor strip/kolase.',
      highlights: [
        'Kamera live dengan pergantian kamera depan/belakang serta mode cermin (mirror)',
        'Timer 3, 5, atau 10 detik lengkap dengan suara shutter dan efek flash',
        'Pilihan layout strip 2, 3, 4, dan 6 foto serta kolase 2 × 2 dan 2 × 3 siap unduh',
      ],
      stack: ['TypeScript', 'Camera API', 'HTML5 Canvas', 'Web App'],
      repoUrl: 'https://github.com/azbytex/Fotokan-PhotoBooth-Online',
    },
    {
      id: 'xvoid',
      title: 'X-Void Hub — Web Platform',
      year: '2026',
      category: 'Fullstack',
      summary:
        'Web hub resmi dan platform terpusat untuk ekosistem X-Void yang berfokus pada intelligence, OSINT, security, dan tooling.',
      problem:
        'Utilitas dan informasi ekosistem X-Void membutuhkan satu portal terpusat yang cepat diakses dan mudah dinavigasi.',
      solution:
        'Mengembangkan platform hub web yang ringkas dan men-deploy-nya di Vercel agar dapat diakses dengan latensi rendah.',
      highlights: [
        'Menjadi gerbang utama dokumentasi dan layanan ekosistem X-Void',
        'Terintegrasi dengan workflow deployment Vercel pada domain xvoid-hub.vercel.app',
        'Struktur modular untuk pengembangan tools berbasis Python & web',
      ],
      stack: ['Python', 'Web Platform', 'OSINT / Security', 'Vercel'],
      repoUrl: 'https://github.com/azbytex/project-xvoid',
      liveUrl: 'https://xvoid-hub.vercel.app/',
    },
    {
      id: 'vision-app',
      title: 'Vision App — Camera Tracking Automation',
      year: '2026',
      category: 'Mobile & Automation',
      summary:
        'Aplikasi mobile berbasis Kotlin untuk otomasi pelacakan kamera (Camera Tracking Automation) di perangkat Android.',
      problem:
        'Kebutuhan pelacakan objek/pergerakan kamera secara otomatis tanpa kontrol manual terus-menerus di perangkat Android.',
      solution:
        'Mengimplementasikan alur camera tracking terotomasi secara native menggunakan Kotlin agar responsif dan stabil di perangkat Android.',
      highlights: [
        'Dibangun secara native dengan Kotlin untuk akses kamera berperforma tinggi',
        'Fokus pada pipeline otomasi pelacakan visual secara real-time',
        'Arsitektur proyek Android yang bersih dan mudah dikembangkan lanjut',
      ],
      stack: ['Kotlin', 'Android', 'Camera Tracking', 'Automation'],
      repoUrl: 'https://github.com/azbytex/vision_app',
    },
  ] satisfies ProjectItem[],
  experiences: [
    {
      role: 'Mahasiswa S1 Sistem Informasi',
      org: 'Universitas Komputer Indonesia (UNIKOM) · Bandung',
      period: 'Aktif Sekarang',
      description:
        'Menjalani program studi S1 Sistem Informasi dengan fokus pada analisis dan perancangan sistem, pengembangan aplikasi web, basis data, serta pemanfaatan teknologi informasi dalam solusi digital.',
    },
    {
      role: 'Developer & Creator (@azbytex)',
      org: 'Proyek Mandiri & Open Source · GitHub',
      period: '2022 — Sekarang',
      description:
        'Merancang, membangun, dan mempublikasikan berbagai proyek nyata seperti Slonest (PWA & AI), Fotokan PhotoBooth Online (TypeScript), X-Void Hub (Python & Vercel), dan Vision App (Kotlin).',
    },
    {
      role: 'Eksplorasi Frontend, Mobile & Backend',
      org: 'JavaScript, TypeScript, Flutter & Laravel',
      period: 'Berkelanjutan',
      description:
        'Mengembangkan antarmuka modern menggunakan HTML, CSS, JS/TS, React, dan Figma, sekaligus memperdalam pengembangan lintas platform dengan Flutter/Dart serta backend PHP/Laravel dan Python.',
    },
  ] satisfies ExperienceItem[],
};
