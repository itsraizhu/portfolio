// ============================================================================
// DATA PORTOFOLIO — Edit file ini untuk memperbarui teks, kontak, dan proyek.
// ============================================================================

export const profile = {
  shortName: 'M. Fairuz',
  fullName: 'M. Fairuz Firerza Aliushami',
  role: 'Mahasiswa Sistem Informasi Universitas Mulawarman yang memadukan pengembangan perangkat lunak, cara berpikir analitis, dan kreativitas untuk membangun solusi digital.',
  photo: {
    src: `${import.meta.env.BASE_URL}foto.jpg`,
    alt: 'Foto formal M. Fairuz Firerza Aliushami mengenakan jas almamater kuning mustard Universitas Mulawarman berlogo hijau dengan latar belakang merah',
  },
  terminal: {
    promptPrefix: 'fairuz@unmul:~$',
    entries: [
      {
        command: 'whoami',
        output: 'M. Fairuz Firerza Aliushami — Sistem Informasi, Universitas Mulawarman',
      },
      {
        command: 'cat fokus.txt',
        output: 'Web & aplikasi | Analitik data | Machine learning | Sistem Linux',
      },
      {
        command: 'cat prestasi.txt',
        output: 'Juara 1 Web Development — Liga Digital Nasional 2024',
      },
    ],
  },
}

export const navLinks = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Perjalanan', href: '#perjalanan' },
  { label: 'Fokus', href: '#fokus' },
  { label: 'Kontak', href: '#kontak' },
]

export const about = {
  title: 'Mulai dari rasa penasaran',
  columns: [
    'Perjalanannya bermula dari rasa penasaran sederhana tentang cara kerja teknologi dan bagaimana teknologi bisa menjadi solusi yang berarti. Sebelum memasuki bangku kuliah, ia menjabat sebagai Ketua OSIS di SMAN 3 PPU, tempat ia melatih kepemimpinan, komunikasi, dan kerja sama tim.',
    'Sebagai mahasiswa Sistem Informasi Universitas Mulawarman, ia memiliki minat kuat pada teknologi, pengembangan perangkat lunak, dan pemecahan masalah analitis. Ia gemar bereksperimen dengan teknologi baru, membangun proyek pribadi, dan terus berkembang melalui praktik langsung.',
  ],
}

export const journey = [
  {
    period: 'Masa SMA',
    title: 'Ketua OSIS — SMAN 3 PPU',
    description:
      'Memimpin organisasi siswa sekaligus melatih kepemimpinan, komunikasi efektif, dan kerja sama tim dalam berbagai kegiatan sekolah.',
  },
  {
    period: '2024',
    title: 'Juara 1 Web Development — Liga Digital Nasional 2024',
    description:
      'Meraih peringkat pertama pada bidang pengembangan web tingkat nasional sebagai buah dari eksplorasi dan praktik langsung.',
  },
  {
    period: 'Sekarang',
    title: 'Mahasiswa Sistem Informasi — Universitas Mulawarman',
    description:
      'Menjelajahi pengembangan web dan aplikasi, analitik data, machine learning, dan sistem Linux untuk menciptakan solusi digital yang inovatif.',
  },
]

export const achievement = {
  rank: '1st',
  title: 'Web Development — Liga Digital Nasional 2024',
  subtitle: 'Penghargaan tingkat nasional dalam perancangan dan pengembangan solusi berbasis web.',
}

export const focuses = [
  {
    number: '01',
    title: 'Web & aplikasi',
    description:
      'Merancang dan membangun antarmuka serta sistem aplikasi yang rapi, responsif, dan fungsional.',
  },
  {
    number: '02',
    title: 'Analitik data',
    description:
      'Mengolah dan membaca pola dari data untuk mendukung pemecahan masalah secara analitis.',
  },
  {
    number: '03',
    title: 'Machine learning',
    description:
      'Mempelajari pemodelan cerdas dan penerapannya untuk menghadirkan fitur yang adaptif.',
  },
  {
    number: '04',
    title: 'Sistem Linux',
    description:
      'Memahami lingkungan sistem operasi Linux, baris perintah, dan alur kerja pengembangan di dalamnya.',
  },
]

// ============================================================================
// PROYEK — Ganti placeholder di bawah ini dengan proyek asli Anda.
// Jika sudah diisi, ubah isPlaceholder menjadi false dan isi demoUrl / repoUrl.
// ============================================================================
export const projects = [
  {
    id: 'proyek-1',
    isPlaceholder: true,
    statusLabel: 'Proyek akan ditambahkan',
    title: 'Slot Proyek 01',
    description:
      'Ruang ini disiapkan untuk mendokumentasikan proyek pengembangan web atau aplikasi yang sedang dan akan dikerjakan.',
    techStack: ['React', 'Tailwind CSS'],
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'proyek-2',
    isPlaceholder: true,
    statusLabel: 'Proyek akan ditambahkan',
    title: 'Slot Proyek 02',
    description:
      'Ruang ini disiapkan untuk proyek eksplorasi analitik data maupun eksperimen machine learning.',
    techStack: ['Python', 'Data Analysis'],
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'proyek-3',
    isPlaceholder: true,
    statusLabel: 'Proyek akan ditambahkan',
    title: 'Slot Proyek 03',
    description:
      'Ruang ini disiapkan untuk utilitas, skrip sistem Linux, atau proyek pribadi lainnya.',
    techStack: ['Linux', 'Automation'],
    demoUrl: '',
    repoUrl: '',
  },
]

// ============================================================================
// KONTAK — Ganti href placeholder di bawah ini dengan tautan asli Anda.
// ============================================================================
export const contacts = [
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:email.anda@contoh.com',
    external: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/username-anda',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/username-anda',
    external: true,
  },
]
