/**
 * ============================================================================
 * M. FAIRUZ FIRERZA ALIUSHAMI (RAIZHU) — BILINGUAL TRANSLATION DICTIONARY (ID / ENG)
 * ============================================================================
 * Pure Vanilla JavaScript curated language dictionary and reactive switcher.
 * No external frameworks, clean and instant UI updates.
 */

const TRANSLATIONS = {
  en: {
    // Navigation Links
    nav_about: "About",
    nav_experience: "Experience",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_contact: "Contact",
    nav_cv: "CV",

    // Hero Section
    hero_title_1: "INFORMATION",
    hero_title_2: "SYSTEMS",
    hero_tag_right: "/ WEB & SOFTWARE ENG",

    // Bio ("Hey!") Section
    bio_heading: "Hey!",
    bio_text_lead: "Hi, I’m <span class=\"bio-name-highlight\">M. Fairuz Firerza Aliushami</span>, also known as RaiZhu. I’m an Information Systems student at Universitas Mulawarman focused on web development and software engineering.",
    bio_paragraph_1: "I enjoy building web apps from the UI down to the backend, keeping things clean, practical, and easy to maintain.",
    bio_paragraph_2: "Before college, I won 1st place in Web Development at Liga Digital Nasional, and I’m still learning by building real projects every day.",
    btn_download_cv: "Download CV",
    btn_view_experience: "View Experience",
    btn_view_projects: "View Projects",

    // Philosophy Section
    philosophy_text: "Good software stays simple, solves a real problem, and feels effortless to use.",

    // Work Experience Section
    exp_title_work: "Journey &",
    exp_title_exp: "Achievements",
    exp_sub_label: "Education & National Recognition",
    btn_explore_skills: "Explore Skills",

    // Experience Item 1 (SMAN 3 PPU)
    exp_1_category: "High School · Early Foundation",
    exp_1_role: "High School Student",
    exp_1_period: "High School",
    exp_1_bullet_1: "Built an early interest in information technology, programming logic, and modern web development during high school.",
    exp_1_bullet_2: "Actively practiced frontend and web fundamentals independently to prepare for national-level tech competitions.",
    exp_1_bullet_3: "Developed strong analytical thinking, discipline, and collaborative problem-solving habits.",

    // Experience Item 2 (Liga Digital Nasional)
    exp_2_category: "National Achievement · Web Development · Highlight",
    exp_2_role: "1st Place — Web Development",
    exp_2_period: "1st Place National",
    exp_2_bullet_1: "Won 1st Place in Web Development at Liga Digital Nasional by designing and shipping a complete, functional web application under tight deadlines.",
    exp_2_bullet_2: "Engineered responsive user interfaces and clean component architecture focused on usability, aesthetics, and performance.",
    exp_2_bullet_3: "Solved real-world competition challenges through structured system workflows and reliable web implementation.",
    exp_2_bullet_4: "Presented technical architecture, product value, and live demonstration effectively to the national judging panel.",

    // Experience Item 3 (Universitas Mulawarman)
    exp_3_category: "Higher Education · Current",
    exp_3_role: "Information Systems Student",
    exp_3_period: "Present",
    exp_3_bullet_1: "Pursuing a degree in Information Systems with a focus on modern web development, software engineering, and structured system design.",
    exp_3_bullet_2: "Applying modern engineering practices across frontend frameworks, backend APIs, and relational database modeling.",
    exp_3_bullet_3: "Actively exploring current-era IT ecosystems, cloud deployment, and AI-assisted development workflows.",
    exp_3_bullet_4: "Translating real-world business and user requirements into reliable, maintainable digital solutions.",

    // Skills Section
    skills_title: "Skills & Capabilities",
    skills_sub_label: "Core Competencies & Technical Capabilities",
    skills_competency_label: "Competency Stack:",
    skill_prev_btn: "Previous Skill Capability",
    skill_next_btn: "Next Skill Capability",

    // Skills Dial Items
    skill_1_title: "Modern Web Development",
    skill_1_desc: "Building fast, responsive, and accessible web applications using modern frontend frameworks, semantic markup, and clean component architecture.",
    skill_1_focus_label: "Key Frontend Focus",
    skill_1_badges: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
    skill_1_disc_0_title: "Responsive UI",
    skill_1_disc_0_desc: "Adaptive layouts and fluid interactions across desktop and mobile viewports.",
    skill_1_disc_1_title: "Component Architecture",
    skill_1_disc_1_desc: "Reusable, type-safe UI components with maintainable state management.",
    skill_1_disc_2_title: "Web Performance",
    skill_1_disc_2_desc: "Fast loading times, clean asset optimization, and smooth animations.",

    skill_2_title: "Backend & Software Engineering",
    skill_2_desc: "Designing reliable server-side logic, RESTful APIs, and relational databases with clean architecture and maintainable codebases.",
    skill_2_focus_label: "Key Engineering Focus",
    skill_2_badges: ["Node.js", "REST API", "PostgreSQL", "MySQL", "Prisma", "Clean Code"],
    skill_2_disc_0_title: "API Design",
    skill_2_disc_0_desc: "Structured, secure REST endpoints with clear validation and error handling.",
    skill_2_disc_1_title: "Database Modeling",
    skill_2_disc_1_desc: "Normalized relational schemas, efficient queries, and reliable data integrity.",
    skill_2_disc_2_title: "Auth & Security",
    skill_2_disc_2_desc: "Role-based access control, input sanitization, and safe session flows.",
    skill_2_disc_3_title: "Maintainable Code",
    skill_2_disc_3_desc: "Modular software architecture built for readability and long-term scaling.",

    skill_3_title: "Information Systems & UI/UX",
    skill_3_desc: "Bridging business needs and technical execution through system analysis, workflow modeling, and user-centered interface design.",
    skill_3_focus_label: "Key Systems Focus",
    skill_3_badges: ["System Analysis", "ERD & UML", "Figma", "Wireframing", "SQL"],
    skill_3_disc_0_title: "Requirement Analysis",
    skill_3_disc_0_desc: "Translating organizational problems into clear functional specifications.",
    skill_3_disc_1_title: "Process Modeling",
    skill_3_disc_1_desc: "Structuring data flows, ERDs, and UML diagrams before implementation.",
    skill_3_disc_2_title: "Interface Prototyping",
    skill_3_disc_2_desc: "Designing intuitive user journeys and interactive prototypes in Figma.",

    skill_4_title: "DevOps, Cloud & AI Workflows",
    skill_4_desc: "Shipping software reliably with modern version control, cloud deployment platforms, containerization, and AI-assisted engineering workflows.",
    skill_4_focus_label: "Key Workflow Focus",
    skill_4_badges: ["Git & GitHub", "Vercel", "Docker", "CI/CD", "Linux", "AI Workflows"],
    skill_4_disc_0_title: "Version Control",
    skill_4_disc_0_desc: "Clean branching strategies, pull requests, and collaborative Git workflows.",
    skill_4_disc_1_title: "Cloud Deployment",
    skill_4_disc_1_desc: "Automated builds, preview environments, and production hosting on Vercel.",
    skill_4_disc_2_title: "AI-Assisted Dev",
    skill_4_disc_2_desc: "Leveraging modern AI tools for faster debugging, testing, and iteration.",

    // Featured Projects Section
    projects_title: "Featured Projects",
    projects_sub_label: "Coming Soon · Selected Works & Case Studies",
    projects_coming_soon_badge: "In Progress",
    projects_coming_soon_title: "Coming Soon",
    projects_coming_soon_desc: "Selected web development & software engineering case studies are currently being curated and documented. Stay tuned!",
    btn_get_in_touch: "Email Me",
    folder_hint: "Hover to lean · Click to open folder",
    btn_view_details: "View Details",
    btn_visit_website: "Visit Website ↗",

    // Project Cards Static
    proj_1_title: "Campus IT Helpdesk & Infrastructure Monitoring",
    proj_1_desc: "Integrated IT service portal and real-time campus network infrastructure monitoring dashboard for PTDI-STTD.",
    proj_2_title: "Low-Overhead Extended Detection and Response (XDR)",
    proj_2_desc: "A team-based project exploring a lightweight XDR approach for a fintech environment, combining endpoint and network security monitoring with a web dashboard.",
    proj_3_title: "Face Recognition Attendance System",
    proj_3_desc: "A digital attendance system combining Laravel and Python face recognition services to streamline biometric verification and attendance record management for PTDI-STTD cadets.",
    proj_4_title: "AdoptMe — Pet Adoption & Shelter App",
    proj_4_desc: "Developed a cross-platform pet adoption application for Android and Web to simplify pet discovery and organize the adoption process between shelters and adopters. Combines an interactive pet catalog, WhatsApp booking, and an admin shelter CMS.",
    proj_5_title: "K3-Secure — PPE Detection & Monitoring",
    proj_5_desc: "A Flask-powered web application utilizing computer vision to monitor workplace Personal Protective Equipment (PPE) compliance across camera feeds and video archives.",
    proj_6_title: "Brew-On — Interactive Brand Experience",
    proj_6_desc: "A conceptual interactive landing page simulation for a modern cafe, created as a personal showcase to demonstrate bespoke design capability, curtain reveal scroll physics, and prospective client acquisition.",

    // Project Modal UI
    modal_about: "About the Project",
    modal_scope: "Project Scope",
    modal_highlights: "Key Features",
    modal_highlights_k3: "Key Technical Implementation",
    modal_tech_stack: "Tech Stack",
    modal_close: "Close Window",
    modal_inspect: "Click to inspect full resolution",
    modal_active_view: "Active View",

    // Footer Section
    footer_bio: "Information Systems student at Universitas Mulawarman focused on modern web development and software engineering.",
    footer_col_explore: "EXPLORE",
    footer_col_connect: "CONNECT",
    footer_col_resources: "RESOURCES",
    footer_link_about: "About",
    footer_link_experience: "Experience",
    footer_link_projects: "Projects",
    footer_link_skills: "Skills",
    footer_link_download_cv: "Download CV",
    footer_link_contact: "Contact via Email",
    footer_copyright: "© 2026 M. Fairuz Firerza Aliushami (RaiZhu). All rights reserved.",

    // Email Contact
    btn_contact_email: "Email Me",
    btn_contact_wa: "Email Me",
    floating_wa_label: "Email Me",
    floating_wa_tooltip: "Send an Email to RaiZhu",
    wa_modal_title: "Contact via WhatsApp",
    wa_modal_subtitle: "Choose your inquiry below. A neatly structured message will be pre-filled in WhatsApp.",
    wa_type_heading: "What are you interested in?",
    wa_type_web: "Website Inquiry & Development",
    wa_type_web_desc: "Interested in ordering or building a website, landing page, custom system, or redesign.",
    wa_type_portfolio: "Interested After Viewing Portfolio",
    wa_type_portfolio_desc: "Impressed by my portfolio, exploring job/internship opportunities, or tech collaboration.",
    wa_category_tags_label: "Select Specific Topics / Needs:",
    wa_name_label: "Your Name *",
    wa_name_placeholder: "e.g. Alex / Sarah",
    wa_org_label: "Company / Organization (Optional)",
    wa_org_placeholder: "e.g. Acme Corp / Universitas Mulawarman",
    wa_msg_label: "Additional Notes or Message (Optional)",
    wa_msg_placeholder_web: "Tell me a bit about your website idea, required features, or reference design...",
    wa_msg_placeholder_portfolio: "Let me know what caught your attention, topic of discussion, or collaboration proposal...",
    wa_preview_label: "WhatsApp Message Preview",
    wa_send_btn: "Open & Chat on WhatsApp",
    wa_phone_note: "fairuzerza@gmail.com · Direct Contact",
    wa_name_required_alert: "Please enter your name before continuing."
  },

  id: {
    // Navigation Links
    nav_about: "Tentang",
    nav_experience: "Pengalaman",
    nav_projects: "Proyek",
    nav_skills: "Keahlian",
    nav_contact: "Kontak",
    nav_cv: "CV",

    // Hero Section
    hero_title_1: "SISTEM",
    hero_title_2: "INFORMASI",
    hero_tag_right: "/ WEB & SOFTWARE ENG",

    // Bio ("Hey!") Section
    bio_heading: "Hai!",
    bio_text_lead: "Halo, saya <span class=\"bio-name-highlight\">M. Fairuz Firerza Aliushami</span>, biasa dipanggil RaiZhu. Saat ini kuliah Sistem Informasi di Universitas Mulawarman dengan minat utama di web development dan software engineering.",
    bio_paragraph_1: "Saya suka ngulik cara kerja web dari sisi tampilan sampai backend, bikin aplikasi yang enak dipakai, gampang dirawat, dan jelas fungsinya.",
    bio_paragraph_2: "Pernah meraih Juara 1 Web Development di Liga Digital Nasional, dan sekarang terus mengasah skill lewat proyek-proyek baru di bangku kuliah.",
    btn_download_cv: "Unduh CV",
    btn_view_experience: "Lihat Pengalaman",
    btn_view_projects: "Lihat Proyek",

    // Philosophy Section
    philosophy_text: "Kode yang baik itu sederhana, jelas tujuannya, dan benar-benar membantu orang yang memakainya.",

    // Work Experience Section
    exp_title_work: "Perjalanan &",
    exp_title_exp: "Prestasi",
    exp_sub_label: "Pendidikan & Pencapaian Nasional",
    btn_explore_skills: "Jelajahi Keahlian",

    // Experience Item 1 (SMAN 3 PPU)
    exp_1_category: "Pendidikan Menengah · Fondasi Awal",
    exp_1_role: "Siswa SMA",
    exp_1_period: "SMA",
    exp_1_bullet_1: "Membangun ketertarikan awal pada teknologi informasi, logika pemrograman, dan pengembangan web modern sejak bangku SMA.",
    exp_1_bullet_2: "Aktif melatih fundamental frontend dan web development secara mandiri untuk menghadapi kompetisi teknologi tingkat nasional.",
    exp_1_bullet_3: "Mengasah pola pikir analitis, disiplin belajar, dan pemecahan masalah secara kolaboratif.",

    // Experience Item 2 (Liga Digital Nasional)
    exp_2_category: "Prestasi Nasional · Web Development · Unggulan",
    exp_2_role: "Juara 1 — Web Development",
    exp_2_period: "Juara 1 Nasional",
    exp_2_bullet_1: "Meraih Juara 1 bidang Web Development pada ajang Liga Digital Nasional dengan merancang dan membangun aplikasi web fungsional secara menyeluruh dalam tenggat waktu ketat.",
    exp_2_bullet_2: "Mengembangkan antarmuka responsif dan arsitektur komponen yang rapi dengan fokus pada kenyamanan pengguna, estetika, serta performa.",
    exp_2_bullet_3: "Menyelesaikan tantangan studi kasus kompetisi melalui alur sistem yang terstruktur dan implementasi web yang andal.",
    exp_2_bullet_4: "Mempresentasikan arsitektur teknis, nilai produk, dan demonstrasi langsung secara efektif di hadapan dewan juri nasional.",

    // Experience Item 3 (Universitas Mulawarman)
    exp_3_category: "Pendidikan Tinggi · Terkini",
    exp_3_role: "Mahasiswa Sistem Informasi",
    exp_3_period: "Sekarang",
    exp_3_bullet_1: "Menempuh studi Sistem Informasi dengan fokus utama pada pengembangan web modern, rekayasa perangkat lunak, dan perancangan sistem terstruktur.",
    exp_3_bullet_2: "Menerapkan praktik rekayasa modern mulai dari framework frontend, backend API, hingga pemodelan basis data relasional.",
    exp_3_bullet_3: "Aktif mengeksplorasi ekosistem IT terkini, cloud deployment, serta alur kerja pengembangan berbantuan AI.",
    exp_3_bullet_4: "Menerjemahkan kebutuhan bisnis dan pengguna menjadi solusi digital yang andal serta mudah dipelihara.",

    // Skills Section
    skills_title: "Keahlian & Kemampuan",
    skills_sub_label: "Kompetensi Utama & Kapabilitas Teknis",
    skills_competency_label: "Keahlian Utama:",
    skill_prev_btn: "Keahlian Sebelumnya",
    skill_next_btn: "Keahlian Berikutnya",

    // Skills Dial Items
    skill_1_title: "Pengembangan Web Modern",
    skill_1_desc: "Membangun aplikasi web yang cepat, responsif, dan mudah diakses menggunakan framework frontend modern, struktur semantik, dan arsitektur komponen yang rapi.",
    skill_1_focus_label: "Fokus Frontend Utama",
    skill_1_badges: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
    skill_1_disc_0_title: "UI Responsif",
    skill_1_disc_0_desc: "Tata letak adaptif dan interaksi mulus di berbagai ukuran layar desktop maupun mobile.",
    skill_1_disc_1_title: "Arsitektur Komponen",
    skill_1_disc_1_desc: "Komponen UI reusable, type-safe, dengan manajemen state yang terstruktur.",
    skill_1_disc_2_title: "Performa Web",
    skill_1_disc_2_desc: "Waktu muat cepat, optimasi aset, dan animasi antarmuka yang halus.",

    skill_2_title: "Backend & Software Engineering",
    skill_2_desc: "Merancang logika server yang andal, REST API, dan basis data relasional dengan arsitektur bersih serta kode yang mudah dikembangkan.",
    skill_2_focus_label: "Fokus Rekayasa Utama",
    skill_2_badges: ["Node.js", "REST API", "PostgreSQL", "MySQL", "Prisma", "Clean Code"],
    skill_2_disc_0_title: "Desain API",
    skill_2_disc_0_desc: "Endpoint REST yang terstruktur, aman, dengan validasi dan penanganan error yang jelas.",
    skill_2_disc_1_title: "Pemodelan Database",
    skill_2_disc_1_desc: "Skema relasional ternormalisasi, query efisien, dan integritas data terjaga.",
    skill_2_disc_2_title: "Autentikasi & Keamanan",
    skill_2_disc_2_desc: "Kontrol akses berbasis peran, sanitasi input, dan alur sesi yang aman.",
    skill_2_disc_3_title: "Kode Terstruktur",
    skill_2_disc_3_desc: "Arsitektur modular yang mudah dibaca dan siap berkembang jangka panjang.",

    skill_3_title: "Sistem Informasi & UI/UX",
    skill_3_desc: "Menjembatani kebutuhan bisnis dan eksekusi teknis melalui analisis sistem, pemodelan alur kerja, serta desain antarmuka berpusat pada pengguna.",
    skill_3_focus_label: "Fokus Sistem Utama",
    skill_3_badges: ["Analisis Sistem", "ERD & UML", "Figma", "Wireframing", "SQL"],
    skill_3_disc_0_title: "Analisis Kebutuhan",
    skill_3_disc_0_desc: "Menerjemahkan permasalahan organisasi menjadi spesifikasi fungsional yang jelas.",
    skill_3_disc_1_title: "Pemodelan Proses",
    skill_3_disc_1_desc: "Menyusun alur data, ERD, dan diagram UML sebelum tahap implementasi.",
    skill_3_disc_2_title: "Prototipe Antarmuka",
    skill_3_disc_2_desc: "Merancang alur pengguna intuitif dan prototipe interaktif di Figma.",

    skill_4_title: "DevOps, Cloud & Alur Kerja AI",
    skill_4_desc: "Merilis perangkat lunak secara andal dengan version control modern, platform deployment cloud, kontainerisasi, dan alur kerja rekayasa berbantuan AI.",
    skill_4_focus_label: "Fokus Alur Kerja Utama",
    skill_4_badges: ["Git & GitHub", "Vercel", "Docker", "CI/CD", "Linux", "AI Workflows"],
    skill_4_disc_0_title: "Version Control",
    skill_4_disc_0_desc: "Strategi branching rapi, pull request, dan kolaborasi tim berbasis Git.",
    skill_4_disc_1_title: "Cloud Deployment",
    skill_4_disc_1_desc: "Build otomatis, preview environment, dan hosting produksi di Vercel.",
    skill_4_disc_2_title: "Pengembangan Berbantuan AI",
    skill_4_disc_2_desc: "Memanfaatkan tools AI modern untuk debugging, pengujian, dan iterasi lebih cepat.",

    // Featured Projects Section
    projects_title: "Proyek Unggulan",
    projects_sub_label: "Segera Hadir · Karya Terpilih & Studi Kasus",
    projects_coming_soon_badge: "Sedang Disiapkan",
    projects_coming_soon_title: "Segera Hadir",
    projects_coming_soon_desc: "Kumpulan proyek terpilih di bidang web development & software engineering sedang dikurasi dan didokumentasikan. Nantikan segera!",
    btn_get_in_touch: "Kirim Email",
    folder_hint: "Arahkan kursor untuk memiringkan · Klik untuk membuka folder",
    btn_view_details: "Lihat Detail",
    btn_visit_website: "Kunjungi Web ↗",

    // Project Cards Static
    proj_1_title: "Campus IT Helpdesk & Pemantauan Infrastruktur",
    proj_1_desc: "Portal layanan IT terpadu dan dashboard monitoring infrastruktur jaringan kampus PTDI-STTD secara real-time.",
    proj_2_title: "Low-Overhead Extended Detection and Response (XDR)",
    proj_2_desc: "Proyek tim yang mengeksplorasi pendekatan XDR berbeban komputasi rendah (lightweight) untuk lingkungan fintech, mengintegrasikan monitoring endpoint dan jaringan dengan dashboard web.",
    proj_3_title: "Web Absensi Wajah (Face Recognition Attendance System)",
    proj_3_desc: "Sistem absensi digital terintegrasi berbasis Laravel dan layanan computer vision Python untuk verifikasi biometrik wajah serta pencatatan presensi taruna PTDI-STTD.",
    proj_4_title: "AdoptMe — Aplikasi Adopsi Hewan & Shelter",
    proj_4_desc: "Mengembangkan aplikasi adopsi hewan multiplatform untuk Android dan Web guna memudahkan pencarian hewan dan mengatur proses adopsi antara shelter dan calon adopter. Menggabungkan katalog interaktif, booking via WhatsApp, dan dashboard admin shelter.",
    proj_5_title: "K3-Secure — Sistem Pemantauan APD",
    proj_5_desc: "Aplikasi web berbasis Flask dan model deteksi objek untuk memantau kepatuhan penggunaan Alat Pelindung Diri (APD) pekerja konstruksi/pabrik melalui stream kamera atau arsip video.",
    proj_6_title: "Brew-On — Pengalaman Brand Interaktif",
    proj_6_desc: "Simulasi landing page interaktif konseptual untuk kafe modern, dibuat sebagai showcase personal untuk membuktikan kapabilitas desain bespoke, fisika curtain reveal scroll, serta akuisisi calon klien.",

    // Project Modal UI
    modal_about: "Tentang Proyek",
    modal_scope: "Batasan & Cakupan Proyek",
    modal_highlights: "Fitur Utama",
    modal_highlights_k3: "Poin Fitur & Teknis Utama",
    modal_tech_stack: "Tech Stack",
    modal_close: "Tutup Jendela",
    modal_inspect: "Klik untuk melihat resolusi penuh",
    modal_active_view: "Tampilan Aktif",

    // Footer Section
    footer_bio: "Mahasiswa Sistem Informasi Universitas Mulawarman yang berfokus pada pengembangan web modern dan software engineering.",
    footer_col_explore: "EKSPLORASI",
    footer_col_connect: "HUBUNGI",
    footer_col_resources: "SUMBER DAYA",
    footer_link_about: "Tentang",
    footer_link_experience: "Pengalaman",
    footer_link_projects: "Proyek",
    footer_link_skills: "Keahlian",
    footer_link_download_cv: "Unduh CV",
    footer_link_contact: "Kontak via Email",
    footer_copyright: "© 2026 M. Fairuz Firerza Aliushami (RaiZhu). Seluruh hak cipta dilindungi.",

    // Email Contact
    btn_contact_email: "Kirim Email",
    btn_contact_wa: "Kirim Email",
    floating_wa_label: "Kirim Email",
    floating_wa_tooltip: "Kirim Email ke RaiZhu",
    wa_modal_title: "Hubungi via WhatsApp",
    wa_modal_subtitle: "Pilih keperluan Anda di bawah ini untuk membuat pesan WhatsApp secara rapi & terstruktur.",
    wa_type_heading: "Pilih Keperluan Anda:",
    wa_type_web: "Minat Pembuatan Website",
    wa_type_web_desc: "Ingin memesan atau membuat website baru, landing page, profil bisnis, atau sistem web.",
    wa_type_portfolio: "Tertarik Setelah Melihat Portfolio",
    wa_type_portfolio_desc: "Tertarik dengan portofolio saya, peluang kerja / magang, diskusi proyek, atau kolaborasi.",
    wa_category_tags_label: "Pilih Topik / Kebutuhan Spesifik:",
    wa_name_label: "Nama Lengkap / Panggilan *",
    wa_name_placeholder: "Contoh: Budi Santoso / Rian",
    wa_org_label: "Perusahaan / Instansi (Opsional)",
    wa_org_placeholder: "Contoh: PT Kreasi Digital / Kampus",
    wa_msg_label: "Pesan Tambahan / Catatan Singkat (Opsional)",
    wa_msg_placeholder_web: "Ceritakan sedikit tentang rencana website, fitur yang diinginkan, atau referensi...",
    wa_msg_placeholder_portfolio: "Sampaikan hal yang membuat Anda tertarik, topik diskusi, atau tawaran kerja sama...",
    wa_preview_label: "Pratinjau Pesan WhatsApp",
    wa_send_btn: "Buka & Kirim di WhatsApp",
    wa_phone_note: "fairuzerza@gmail.com · Kontak Langsung",
    wa_name_required_alert: "Mohon isi nama Anda terlebih dahulu."
  }
};

/**
 * Global Language Switcher Manager
 */
(function() {
  const STORAGE_KEY = 'portfolio_language_preference';
  let currentLang = 'en';

  function initLanguage() {
    // 1. Retrieve stored language or default to 'en'
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'id' || stored === 'en') {
        currentLang = stored;
      } else {
        const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
        currentLang = browserLang.startsWith('id') ? 'id' : 'en';
      }
    } catch (e) {
      currentLang = 'en';
    }

    // Apply language immediately
    applyLanguage(currentLang, false);
    bindSwitcherUI();
  }

  function applyLanguage(lang, persist = true) {
    if (lang !== 'en' && lang !== 'id') lang = 'en';
    currentLang = lang;

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {
        // LocalStorage fallback
      }
    }

    document.documentElement.setAttribute('lang', lang);

    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

    // 1. Update text elements ([data-i18n])
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // 2. Update HTML elements with nested styling ([data-i18n-html])
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // 2b. Update input/textarea placeholders ([data-i18n-placeholder])
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // 3. Update Philosophy Scrub Words if present
    updatePhilosophyText(lang);

    // 4. Update Switcher Toggle UI
    updateSwitcherUI(lang);

    // 5. Notify dynamic subsystems (Skills Dial & Project Modals)
    window.dispatchEvent(new CustomEvent('portfolioLanguageChange', {
      detail: { lang, dict }
    }));
  }

  function updatePhilosophyText(lang) {
    const scrubContainer = document.getElementById('philosophyScrubText');
    if (!scrubContainer) return;

    const text = (TRANSLATIONS[lang] && TRANSLATIONS[lang].philosophy_text) 
      || TRANSLATIONS.en.philosophy_text;

    const words = text.split(/\s+/);
    scrubContainer.innerHTML = words
      .map(w => `<span class="word-span scrub-word" style="opacity: 0.18; display: inline-block;">${w}&nbsp;</span>`)
      .join('');
  }

  function updateSwitcherUI(lang) {
    const btnID = document.getElementById('langBtnID');
    const btnEN = document.getElementById('langBtnEN');
    const track = document.getElementById('langToggleTrack');

    if (!btnID || !btnEN) return;

    const isID = lang === 'id';

    btnID.classList.toggle('is-active', isID);
    btnID.setAttribute('aria-pressed', isID ? 'true' : 'false');

    btnEN.classList.toggle('is-active', !isID);
    btnEN.setAttribute('aria-pressed', !isID ? 'true' : 'false');

    if (track) {
      track.classList.toggle('is-id', isID);
      track.classList.toggle('is-en', !isID);
      track.setAttribute('aria-checked', isID ? 'false' : 'true');
    }
  }

  function bindSwitcherUI() {
    const btnID = document.getElementById('langBtnID');
    const btnEN = document.getElementById('langBtnEN');
    const track = document.getElementById('langToggleTrack');

    if (btnID) {
      btnID.addEventListener('click', (e) => {
        e.stopPropagation();
        applyLanguage('id', true);
      });
    }

    if (btnEN) {
      btnEN.addEventListener('click', (e) => {
        e.stopPropagation();
        applyLanguage('en', true);
      });
    }

    if (track) {
      track.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextLang = currentLang === 'id' ? 'en' : 'id';
        applyLanguage(nextLang, true);
      });
    }
  }

  // Expose global methods
  window.setLanguage = function(lang) {
    applyLanguage(lang, true);
  };

  window.PortfolioI18n = {
    setLanguage: applyLanguage,
    getLanguage: () => currentLang,
    getTranslations: () => TRANSLATIONS
  };

  // Run on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguage);
  } else {
    initLanguage();
  }
})();
