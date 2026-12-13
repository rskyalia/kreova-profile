export const contact = { whatsapp: '', email: '', instagram: 'https://instagram.com/kreovastudio.idn' };
export const nav = [
  ['home', 'Home'],
  ['work', 'Work'],
  ['about', 'About'],
  ['services', 'Services'],
  ['journal', 'Journal'],
  ['contact', 'Contact'],
];
export const projects = [
  {
    slug: 'kedai-rasa',
    title: 'Kedai Rasa',
    cat: 'Website Development',
    desc: 'Konsep situs menu dan reservasi untuk kedai lokal.',
    cn: 'c2',
    tone: 'bordo',
    images: [
      '/work/kedairasa/01-hero.png',
      '/work/kedairasa/02-burgers.png',
      '/work/kedairasa/03-shawarma.png',
      '/work/kedairasa/04-pizza.png',
      '/work/kedairasa/05-rolls.png',
      '/work/kedairasa/06-drinks.png',
      '/work/kedairasa/07-cerita.png',
      '/work/kedairasa/08-pesan.png',
      '/work/kedairasa/09-penutup.png',
    ],
    // Susunan galeri: gambar pertama jadi cover, sisanya dikelompokkan per tema.
    // span: 'half' = 2 kolom per baris, 'third' = 3 kolom per baris.
    gallery: {
      cover: { src: '/work/kedairasa/01-hero.png', alt: 'Halaman utama Kedai Rasa' },
      groups: [
        {
          title: 'Menu Showcase',
          note: 'Setiap kategori punya warna dan visual produk sendiri, supaya menu terasa hidup.',
          items: [
            { src: '/work/kedairasa/02-burgers.png', title: 'Burgers', caption: 'Latar oranye hangat dengan model 3D burger dan daftar menu kaca.', span: 'half' },
            { src: '/work/kedairasa/03-shawarma.png', title: 'Shawarma', caption: 'Nuansa hijau tua yang tenang, dengan tipografi besar sebagai ornamen.', span: 'half' },
            { src: '/work/kedairasa/04-pizza.png', title: 'Pizza', caption: 'Kuning cerah untuk menu berbagi bersama.', span: 'third' },
            { src: '/work/kedairasa/05-rolls.png', title: 'Rolls', caption: 'Merah terakota dengan visual sushi roll yang dekat dan detail.', span: 'third' },
            { src: '/work/kedairasa/06-drinks.png', title: 'Drinks', caption: 'Biru kontras untuk kategori minuman yang segar.', span: 'third' },
          ],
        },
        {
          title: 'Cerita & Pemesanan',
          note: 'Dari cerita kedai sampai keranjang pesanan, alurnya dibuat singkat dan jelas.',
          items: [
            { src: '/work/kedairasa/07-cerita.png', title: 'Cerita Kedai', caption: 'Kartu bernomor yang menceritakan keunggulan kedai.', span: 'third' },
            { src: '/work/kedairasa/08-pesan.png', title: 'Pesan Menu', caption: 'Pencarian, filter kategori, dan keranjang dalam satu halaman.', span: 'third' },
            { src: '/work/kedairasa/09-penutup.png', title: 'Penutup', caption: 'Pesan penutup yang kuat, lengkap dengan kredit model 3D.', span: 'third' },
          ],
        },
      ],
    },
    details: {
      year: '2026',
      client: 'Concept Project',
      services: ['UI/UX Design', 'Web Development', 'Responsive Design'],
      tech: ['Next.js', 'React', 'CSS'],
      challenge: 'Merancang website menu dan sistem reservasi yang mudah digunakan untuk kedai makanan lokal.',
      solution: 'Desain yang bersih dan intuitif dengan fokus pada tampilan menu yang menarik dan proses reservasi yang sederhana.',
      result: 'Konsep website modern yang menampilkan menu dengan visual menarik dan sistem reservasi yang user-friendly.',
    },
  },
  {
    slug: 'ruang-tumbuh',
    title: 'Ruang Tumbuh',
    cat: 'Brand Identity',
    desc: 'Konsep identitas visual untuk ruang belajar.',
    cn: 'c5',
    tone: 'sage',
  },
  {
    slug: 'pasar-pagi',
    title: 'Pasar Pagi',
    cat: 'Social Media Design',
    desc: 'Konsep sistem konten untuk pasar produk rumahan.',
    cn: 'c7',
    tone: 'saffron',
  },
  {
    slug: 'jelajah-malang',
    title: 'Jelajah Malang',
    cat: 'UI/UX Design',
    desc: 'Konsep aplikasi panduan jalan-jalan kota.',
    cn: 'c9',
    tone: 'green',
  },
];
export const services = [
  ['Brand & Visual Identity', 'Wajah bisnis yang mudah dikenali.', 'Logo, palet warna, panduan visual', 'c6'],
  [
    'Website Development',
    'Situs cepat yang mengubah pengunjung jadi calon klien.',
    'Desain, pengembangan, publikasi',
    'c4',
  ],
  [
    'Social Media Design',
    'Konten konsisten yang tetap terasa milik Anda.',
    'Template, desain feed, materi kampanye',
    'c8',
  ],
  ['Digital Experience', 'Interaksi yang membuat orang betah.', 'Riset alur, prototipe UI, animasi', 'c3'],
];
export const steps = [
  ['Discovery', 'Mengenal bisnis, audiens, dan masalahnya.'],
  ['Strategy', 'Menentukan arah dan prioritas.'],
  ['Design', 'Merancang tampilan dan alur.'],
  ['Development', 'Membangun dan menguji.'],
  ['Delivery', 'Serah terima dan pendampingan.'],
];
export const journal = [
  ['Design insights', 'Mengapa identitas yang konsisten lebih mudah diingat'],
  ['Creative technology', 'Animasi web yang membantu, bukan mengganggu'],
  ['Behind the scenes', 'Cara seekor kucing lolos rapat desain'],
  ['Project stories', 'Dari sketsa konsep menjadi halaman jadi'],
];
