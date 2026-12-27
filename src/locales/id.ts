import { Dictionary, BankingProjectCategory } from './en';

export const id: Dictionary = {
  hero: {
    greeting: "Hai, saya",
    name: "Stefan Cornelius",
    location: "Jakarta, Indonesia",
    role: "Quality Assurance Engineer | QA Analyst",
    description: "Quality Assurance Engineer dengan pengalaman lebih dari 4 tahun di sektor perbankan dan asuransi, terbiasa menangani pengujian aplikasi web, mobile (Android/iOS, Flutter), dan internet banking secara end-to-end. Kuat dalam penyusunan Test Plan, Test Script, Test Case, pelaksanaan SIT, UAT, Regression Testing, API Testing, validasi database SQL, serta otomatisasi menggunakan Katalon, Playwright, dan Cypress—didukung latar belakang pengembangan sistem (Pega, PHP, Java, Next.js, Laravel) untuk analisis teknis dan penelusuran root cause defect.",
    viewWork: "Lihat Karya Saya",
    hireMe: "Pekerjakan Saya",
    downloadCv: "Unduh CV"
  },
  about: {
    title: "Tentang Saya",
    p1: "Dengan pengalaman lebih dari 4 tahun sebagai Quality Assurance di sektor perbankan dan asuransi, saya memastikan aplikasi web portal, internet banking, dan mobile berbasis Flutter memenuhi standar bisnis maupun teknis secara menyeluruh dari hulu ke hilir.",
    p2: "Latar belakang pengembangan sistem menggunakan Pega, PHP, Java, serta stack web modern (Next.js, Laravel) memperkuat kemampuan saya dalam menganalisis integrasi, menelusuri root cause defect, dan berkolaborasi efektif bersama tim developer maupun bisnis.",
    coreCompetencies: "Keahlian Teknis",
    skillsDescription: "Metodologi pengujian, tools automation, proses pengembangan, serta teknologi pemrograman dan database.",
    skillCategories: [
      {
        id: "qa-methodology",
        title: "Metodologi & Pengujian QA",
        skills: [
          "Manual Testing",
          "Test Plan & Test Case Design",
          "SIT",
          "UAT",
          "Regression Testing",
          "Smoke/Sanity Testing",
          "Web & Mobile Testing (Android/iOS, Flutter)"
        ]
      },
      {
        id: "automation-api-perf",
        title: "Automation, API & Performance",
        skills: [
          "Katalon",
          "Playwright",
          "Cypress",
          "Selenium",
          "Appium",
          "Postman",
          "Swagger",
          "JMeter",
          "Pega Testing Automation"
        ]
      },
      {
        id: "tracking-process",
        title: "Bug Tracking & Proses",
        skills: [
          "Jira",
          "Trello",
          "Redmine",
          "Git",
          "SDLC",
          "STLC"
        ]
      },
      {
        id: "programming-db",
        title: "Pemrograman & Database",
        skills: [
          "SQL (MySQL, PostgreSQL)",
          "Java (Java 8)",
          "PHP",
          "TypeScript",
          "Next.js",
          "ReactJS",
          "Laravel",
          "Node.js / Express.js"
        ]
      }
    ]
  },
  dashboard: {
    title: "Metrik Sistem Langsung",
    github: "GitHub",
    commits: "Total Commit",
    repos: "Repositori",
    topLanguage: "Bahasa Utama",
    wakatime: "WakaTime",
    hoursThisWeek: "Jam (Minggu Ini)",
    systemStatus: "Status Sistem",
    database: "Database",
    connected: "TERHUBUNG",
    totalViews: "Total Kunjungan",
    error: "Gagal memuat metrik"
  },
  experience: {
    title: "Pengalaman Kerja",
    description: "Perjalanan karier profesional saya dari waktu ke waktu.",
    items: [
      {
        id: 1,
        role: "Quality Assurance Engineer",
        company: "PT. Infosys Solusi Terpadu",
        period: "Jun 2022 – Sekarang",
        description: "Merancang Test Plan, Test Scenario, Test Script/Test Case, dan Test Result Document sesuai kebutuhan bisnis dan spesifikasi teknis. Melaksanakan SIT, UAT, Smoke, dan Regression Testing pada Web Portal, Internet Banking, dan Mobile (Android/iOS, Flutter). Melakukan API Testing (Postman, Swagger) dan validasi database SQL (MySQL/PostgreSQL), melacak bug hingga verifikasi perbaikan dengan Jira, Trello, Redmine, dan Git, serta menerapkan automation testing (Katalon, Playwright, Cypress) dan uji performa (JMeter)."
      },
      {
        id: 2,
        role: "Pega Developer",
        company: "PT Asuransi Sinarmas",
        period: "Feb 2019 – Mar 2020",
        description: "Mengembangkan dan memelihara modul formulir klaim subrogasi serta formulir layanan asuransi mobil pada platform Pega. Melakukan pengujian otomatis (Testing Automation) berbasis Pega untuk memastikan validasi workflow dan aturan bisnis berjalan sesuai spesifikasi, serta berkolaborasi dengan tim bisnis dan QA dalam debugging dan perbaikan defect sebelum rilis produksi."
      }
    ]
  },
  bankingProjects: {
    title: "Pengalaman Proyek Perbankan & Finansial",
    description: "Rangkaian proyek QA enterprise di PT. Infosys Solusi Terpadu pada aplikasi mobile banking, internet banking korporasi, dan portal web.",
    filters: {
      all: "Semua (8)",
      mobile: "Mobile Banking",
      ibb: "Internet Banking",
      web: "Web Portal"
    },
    headers: {
      project: "Nama Proyek",
      period: "Periode",
      category: "Kategori",
      scope: "Ruang Lingkup & Fokus Pengujian"
    },
    categoryLabels: {
      mobile: "Mobile Banking",
      ibb: "Internet Banking",
      web: "Web Portal"
    },
    items: [
      {
        id: 1,
        name: "Mobile BPD Bank NTBS & Jateng",
        period: "Apr 2025 – Sekarang",
        category: "mobile" as BankingProjectCategory,
        scope: "Eksekusi SIT/UAT dan verifikasi defect untuk rilis fitur aplikasi mobile banking (upgrade Flutter)."
      },
      {
        id: 2,
        name: "BTN-IBB (Internet Banking Business)",
        period: "Feb 2023 – Sekarang",
        category: "ibb" as BankingProjectCategory,
        scope: "Pengujian fitur transaksi bisnis, portal nasabah korporasi, validasi API, serta regresi berkala."
      },
      {
        id: 3,
        name: "Mobile BPD Bank Aceh",
        period: "Mar 2024 – Mar 2025",
        category: "mobile" as BankingProjectCategory,
        scope: "Eksekusi SIT/UAT dan verifikasi defect untuk rilis fitur aplikasi mobile banking (upgrade Flutter)."
      },
      {
        id: 4,
        name: "IBB HiBank",
        period: "Des 2023 – Feb 2024",
        category: "ibb" as BankingProjectCategory,
        scope: "Pengujian fitur transaksi bisnis, portal nasabah korporasi, serta regresi berkala."
      },
      {
        id: 5,
        name: "IBB Victoria",
        period: "Nov 2022 – Nov 2023",
        category: "ibb" as BankingProjectCategory,
        scope: "Pengujian fitur transaksi bisnis, portal nasabah korporasi, validasi API, serta regresi berkala."
      },
      {
        id: 6,
        name: "BTN Mobile Syariah",
        period: "Jun 2022 – Feb 2023",
        category: "mobile" as BankingProjectCategory,
        scope: "Pengujian fungsional dan kompatibilitas aplikasi mobile banking syariah pada platform Android dan iOS."
      },
      {
        id: 7,
        name: "BTN Mobile & Victoria",
        period: "Nov 2022 – Des 2022",
        category: "mobile" as BankingProjectCategory,
        scope: "Eksekusi SIT/UAT dan verifikasi defect untuk rilis fitur aplikasi mobile banking."
      },
      {
        id: 8,
        name: "BTN Property",
        period: "Sep 2022 – Okt 2022",
        category: "web" as BankingProjectCategory,
        scope: "Pengujian alur aplikasi web portal properti dan integrasi layanan backend."
      }
    ]
  },
  projects: {
    title: "Galeri Proyek",
    description: "Kumpulan proyek portofolio QA automation dan pengembangan web saya. Geser atau seret untuk menjelajahi proyek dalam ruang 3D.",
    dragHint: "← Geser untuk memutar galeri, Klik untuk melihat detail →",
    viewRepo: "Lihat Repositori",
    technologies: "Teknologi",
    items: [
      {
        id: 1,
        title: "E-Commerce",
        desc: "Next.js & Stripe",
        image: "/projects/1.jpg",
        github: "https://github.com/akagami007",
        longDesc: "Platform e-commerce full-stack berkinerja tinggi yang dirancang untuk ritel modern. Dilengkapi dengan etalase toko yang responsif, alur pembayaran yang aman melalui Stripe, serta dasbor kustom untuk manajemen inventaris.",
        tags: ["Next.js", "Stripe", "Tailwind CSS", "TypeScript"]
      },
      {
        id: 2,
        title: "QA Manual & Automation",
        desc: "Playwright, Cypress & Katalon",
        image: "/projects/2.jpg",
        github: "https://github.com/akagami007",
        longDesc: "Rangkaian penjaminan mutu (QA) komprehensif yang mencakup metodologi pengujian manual dan jalur pengujian E2E terotomatisasi. Dirancang untuk memastikan setiap peluncuran aplikasi web yang kompleks berjalan tanpa cacat (zero-defect).",
        tags: ["Playwright", "Cypress", "Katalon", "E2E Testing"]
      },
      {
        id: 3,
        title: "CMS OpenTrip",
        desc: "Next.js & Postgresql",
        image: "/projects/CMS OpenTrip.png",
        github: "https://github.com/akagami007",
        longDesc: "Sistem Manajemen Konten (CMS) kustom yang dirancang khusus untuk platform OpenTrip. Memungkinkan para admin untuk mengelola paket tur, pemesanan, hak akses pengguna, serta laporan keuangan dengan mulus dan terpusat.",
        tags: ["Next.js", "PostgreSQL", "Prisma", "Admin Panel"]
      },
      {
        id: 4,
        title: "OpenTrip",
        desc: "Next.js & Express",
        image: "/projects/OpenTrip.png",
        github: "https://github.com/akagami007",
        longDesc: "Portal utama bagi pelanggan untuk memesan pengalaman perjalanan. Ditenagai oleh frontend Next.js yang tangguh dan backend API Express, menawarkan pengecekan ketersediaan tur secara real-time dan sistem otentikasi pengguna yang aman.",
        tags: ["Next.js", "Express.js", "REST API", "Node.js"]
      },
      {
        id: 5,
        title: "Kilau Kebaya",
        desc: "Next.js, Laravel, & Postgresql",
        image: "/projects/KilauKebaya.png",
        github: "https://github.com/akagami007",
        longDesc: "Aplikasi web yang elegan dan modern untuk butik kebaya premium. Mengintegrasikan etalase Next.js yang menawan dengan backend API Laravel yang solid untuk menangani variasi produk dan pesanan yang kompleks.",
        tags: ["Next.js", "Laravel", "PostgreSQL", "E-Commerce"]
      },
      {
        id: 6,
        title: "Coffeshop",
        desc: "Next.js & TailwindCSS",
        image: "/projects/6.jpg",
        github: "https://github.com/akagami007/kopi-kita.git",
        longDesc: "Halaman pendaratan (landing page) dan menu digital yang memanjakan mata untuk kedai kopi lokal. Menampilkan desain pixel-perfect, animasi mikro yang mulus, dan dibangun murni dengan Next.js serta Tailwind CSS demi performa maksimal.",
        tags: ["Next.js", "Tailwind CSS", "Framer Motion", "UI/UX"]
      }
    ]
  },
  credentials: {
    title: "Pendidikan, Sertifikasi & Bahasa",
    description: "Latar belakang akademik, sertifikasi profesional, dan kemampuan bahasa kerja.",
    educationTitle: "Pendidikan",
    education: {
      degree: "S1 Informatika",
      institution: "Universitas Teknologi Digital Indonesia (UTDI) Yogyakarta",
      alias: "a.k.a. STMIK Akakom",
      period: "2014 – 2019"
    },
    certificationsTitle: "Sertifikasi",
    certifications: [
      {
        id: "katalon",
        name: "Sertifikasi Katalon",
        holder: "Stefan Cornelius",
        year: "2025"
      },
      {
        id: "oracle",
        name: "Sertifikasi Oracle",
        holder: "Stefan Cornelius",
        year: "2019"
      }
    ],
    languagesTitle: "Bahasa",
    languages: [
      {
        id: "id",
        name: "Bahasa Indonesia",
        detail: "Komunikasi Lisan & Tertulis",
        level: "Aktif / Native"
      },
      {
        id: "en",
        name: "Bahasa Inggris",
        detail: "Dokumentasi Teknis & Komunikasi Kerja",
        level: "Aktif"
      }
    ]
  },
  socials: {
    title: "Mari Terhubung",
    description: "Temukan saya di media sosial atau hubungi saya secara langsung."
  },
  contact: {
    title: "Mari Bekerja Sama",
    description: "Sedang mencari Quality Assurance Engineer / QA Analyst atau punya proyek freelance QA & web? Mari mulai obrolan di bawah ini."
  },
  chat: {
    botName: "Stefan (Virtual)",
    step1: "Halo! Terima kasih sudah mampir ke portofolio saya. Boleh tahu siapa nama Anda?",
    step2: "Salam kenal, {name}! Boleh minta alamat email Anda agar saya bisa membalas pesan Anda nanti?",
    invalidEmail: "Hmm, sepertinya format emailnya kurang tepat. Boleh coba ketik ulang?",
    step3: "Bagus! Terakhir, apa yang ingin Anda diskusikan? Silakan pilih opsi di bawah atau ketik pesan Anda sendiri.",
    step4: "Menyiapkan pesan Anda untuk dikirim via WhatsApp...",
    success: "Sip! WhatsApp akan terbuka sebentar lagi. Jika tidak terbuka otomatis, Anda bisa mengirimnya secara manual.",
    error: "Terjadi kesalahan. Silakan coba lagi atau hubungi saya via LinkedIn!",
    inputPlaceholderName: "Ketik nama Anda...",
    inputPlaceholderEmail: "Ketik email Anda...",
    inputPlaceholderMessage: "Ketik pesan Anda di sini...",
    sendButton: "Kirim",
    optionJob: "Tawaran Kerja",
    optionFreelance: "Proyek Freelance"
  },
  footer: {
    rights: "Hak cipta dilindungi undang-undang.",
    builtWith: "Dibuat dengan Next.js, Three.js, dan Playwright."
  },
  nav: {
    about: "Tentang",
    skills: "Keahlian",
    experience: "Pengalaman",
    caseStudies: "Studi Kasus",
    contact: "Hubungi Saya"
  }
};
