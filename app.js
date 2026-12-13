/**
 * PT. Anugerah Bakti Prima — Indonesia SaaS Marketplace (multi-vendor)
 * SPA: Etalase → Detail Produk → Keranjang → Checkout → Invoice
 */

/* ==========================================
 * KONFIGURASI
 * ========================================== */
const CONFIG = {
  companyName: 'PT. Anugerah Bakti Prima',
  email: 'info@abpcloud.my.id',
  phoneDisplay: '0815-8488-9915',
  phoneWA: '6281584889915',
  address: '',
  // Form dikirim ke email via FormSubmit (tanpa backend). Submit pertama memerlukan aktivasi dari inbox email tujuan.
  formEndpoint: 'https://formsubmit.co/ajax/info@abpcloud.my.id',
  // GANTI dengan rekening resmi perusahaan sebelum go-live
  bankAccounts: [
    { bank: 'BCA', number: '6090260021', holder: 'Bayu Nurcahyono' },
    { bank: 'Jago', number: '105692105503', holder: 'Bayu Nurcahyono' },
    { bank: 'BRI', number: '140001000726504', holder: 'Bayu Nurcahyono' }
  ],
  adminPasscodes: ['abp2026']
};

/* ==========================================
 * URL LIVE DEMO MASING-MASING PRODUK
 * Bisa berupa string URL langsung atau Array jika memiliki > 1 akses
 * (misal Web Desktop Backoffice & Mobile/PWA Kasir/Jemaat).
 * ========================================== */
const DEMO_URLS = {
  govply: 'https://govply.abpcloud.my.id',
  rekan: 'https://rekan.abpcloud.my.id',
  cultiva: 'https://cultiva.abpcloud.my.id',
  digisale: [
    { label: 'Web Head Office', sublabel: 'Dashboard Pemilik & Gudang', url: 'https://digisale.abpcloud.my.id', icon: '🖥️' },
    { label: 'POS Kasir (PWA)', sublabel: 'Kasir Toko Online/Offline', url: 'https://digisale.abpcloud.my.id/pos', icon: '🛒' }
  ],
  servio: [
    { label: 'Web Management', sublabel: 'Dashboard Workshop & Tim', url: 'https://servio.abpcloud.my.id', icon: '🖥️' },
    { label: 'Customer Portal', sublabel: 'Tracking Servis Pelanggan (PWA)', url: 'https://servio-mobile.abpcloud.my.id', icon: '📱' }
  ],
  ledgery: 'https://ledgery.abpcloud.my.id',
  qrgen: 'https://qrgen.abpcloud.my.id',
  eklesia: [
    { label: 'Web Admin', sublabel: 'Manajemen Data & Keuangan Gereja', url: 'https://eklesia-webadmin.abpcloud.my.id', icon: '🖥️' },
    { label: 'PWA Jemaat', sublabel: 'Aplikasi Mobile Jemaat & Warta', url: 'https://eklesia-mobile.abpcloud.my.id', icon: '📱' }
  ],
  akadex: '',
  rtnet: '',
  bengkelio: 'https://bengkel.abpcloud.my.id',
  kiosio: 'https://kios.abpcloud.my.id',
  airocr: [
    { label: 'Dokumentasi API', sublabel: 'Spesifikasi cURL & JSON', url: '#docs/airocr', icon: '📘' }
  ],
  pph21: 'https://abpcloud.my.id/#kalkulator-pph21'
};

/* ==========================================
 * GATED DEMO & VIDEO WALKTHROUGH (8 PRODUK PRIORITAS)
 * Pengunjung melihat Interactive Guided Tour + Video Walkthrough terlebih dahulu,
 * dan mengisi form singkat (Nama, Instansi, WhatsApp) untuk membuka link Live Demo.
 * ========================================== */
const GATED_DEMO_PRODUCTS = new Set([
  'govply', 'rekan', 'cultiva', 'eklesia', 'akadex', 'digisale', 'servio', 'ledgery'
]);

// Isi dengan link YouTube (youtu.be / youtube.com/watch?v=), Loom, atau file .mp4 jika video sudah siap
const VIDEO_WALKTHROUGHS = {
  govply: '',
  rekan: '',
  cultiva: '',
  eklesia: '',
  akadex: '',
  digisale: '',
  servio: '',
  ledgery: ''
};

const isGatedDemo = (p) => Boolean(p && GATED_DEMO_PRODUCTS.has(p.id));

function getUnlockedDemos() {
  try {
    return JSON.parse(localStorage.getItem('abp_unlocked_demos') || '{}');
  } catch (e) {
    return {};
  }
}

function isDemoUnlocked(productId) {
  const unlocked = getUnlockedDemos();
  return Boolean(unlocked && unlocked[productId]);
}

function saveUnlockedDemo(productId, info) {
  try {
    const unlocked = getUnlockedDemos();
    unlocked[productId] = { ...info, unlockedAt: new Date().toISOString() };
    localStorage.setItem('abp_unlocked_demos', JSON.stringify(unlocked));
  } catch (e) {}
}

function getVideoEmbedHtml(url, productName) {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  // YouTube
  const ytMatch = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (ytMatch) {
    return `<div class="guided-tour-video-wrap"><iframe src="https://www.youtube.com/embed/${ytMatch[1]}?rel=0" title="Video Walkthrough ${escapeHtml(productName)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
  }
  // Loom
  const loomMatch = trimmed.match(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/);
  if (loomMatch) {
    return `<div class="guided-tour-video-wrap"><iframe src="https://www.loom.com/embed/${loomMatch[1]}" title="Video Walkthrough ${escapeHtml(productName)}" allowfullscreen></iframe></div>`;
  }
  // Direct MP4 / WebM
  return `<div class="guided-tour-video-wrap"><video controls controlsList="nodownload" preload="metadata"><source src="${escapeHtml(trimmed)}" type="video/mp4">Browser Anda tidak mendukung pemutar video.</video></div>`;
}

/* ==========================================
 * VENDOR (Marketplace multi-vendor)
 * Tambahkan vendor pihak ketiga di sini, lalu set `vendor` pada produk.
 * ========================================== */
const VENDORS = {
  abp: {
    id: 'abp',
    name: 'ABP Official Labs',
    company: 'PT. Anugerah Bakti Prima',
    verified: true,
    official: true,
    desc: 'Tim pengembang utama PT. Anugerah Bakti Prima untuk solusi enterprise, pemerintahan, pendidikan, agrobisnis, komunitas, dan UMKM.'
  }
};

const CATEGORIES = [
  { id: 'all', label: 'Semua Produk' },
  { id: 'gov', label: 'Pemerintahan & Institusi' },
  { id: 'edu', label: 'Pendidikan' },
  { id: 'community', label: 'Komunitas & Keagamaan' },
  { id: 'enterprise', label: 'Enterprise, HR & Keuangan' },
  { id: 'agro', label: 'Agrobisnis' },
  { id: 'retail', label: 'Retail & UMKM' },
  { id: 'service', label: 'Jasa Lapangan' },
  { id: 'utility', label: 'Utilitas Gratis' }
];

/* ==========================================
 * KATALOG PRODUK (harga sesuai Pricelist.xlsx)
 * ========================================== */
const PRODUCTS = [
  {
    id: 'govply', name: 'GovPly', vendor: 'abp', category: 'gov', color: '#0D9488',
    tagline: 'Tata Naskah Dinas & Persuratan', sector: 'Instansi Pemerintah & Swasta',
    onboarding: 7500000, monthly: 3500000, unit: 'PT', unitLabel: 'Per PT/Bulan',
    thumb: 0, rating: 4.9,
    desc: 'Disposisi surat digital lewat ponsel pimpinan, pelacakan surat real-time, dan arsip digital yang dapat dicari dalam hitungan detik.',
    highlights: ['Disposisi via HP pimpinan', 'Tracking surat real-time', 'Arsip digital & audit log'],
    problems: [
      'Surat fisik tertumpuk di meja pimpinan, terselip, atau terlambat didisposisi saat dinas luar.',
      'Staf sulit melacak posisi surat: di meja siapa dan sudah berapa lama tertahan.',
      'Pemborosan kertas, cetak berulang, dan biaya kurir antar gedung.'
    ],
    solutions: [
      'Disposisi digital yang bisa diproses pimpinan dari smartphone di mana saja.',
      'Timeline alur surat lengkap dengan waktu penanganan per bidang.',
      'Arsip digital terenkripsi dengan pencarian berdasarkan nomor, perihal, atau pengirim.'
    ],
    features: [
      { title: 'Disposisi Cepat via Smartphone', desc: 'Pimpinan meninjau surat & memberi instruksi disposisi langsung dari HP.' },
      { title: 'Agenda Surat Masuk Otomatis', desc: 'Nomor agenda otomatis tanpa risiko ganda, scan surat fisik via kamera.' },
      { title: 'Surat Keluar Berjenjang', desc: 'Draft → penelaahan atasan → finalisasi & penomoran resmi.' },
      { title: 'Hak Akses & Audit Trail', desc: 'Akses sesuai jabatan dan jejak digital setiap tindakan.' }
    ]
  },
  {
    id: 'rekan', name: 'Rekan', vendor: 'abp', category: 'enterprise', color: '#2E8BC9',
    tagline: 'Manajemen SDM, Penggajian & Absensi', sector: 'SDM & Payroll Perusahaan',
    onboarding: 7500000, monthly: 1500000, unit: 'Perusahaan', unitLabel: 'Per PT/Bulan',
    thumb: 0, rating: 4.8,
    desc: 'Hitung gaji, PPh 21 TER, dan BPJS otomatis; absensi GPS geofencing; pengajuan cuti & lembur mandiri.',
    highlights: ['Payroll PPh 21 TER & BPJS', 'Absensi GPS + verifikasi wajah', 'Self-service cuti & lembur'],
    problems: [
      'Hitung gaji, lembur, dan potongan BPJS/pajak di Excel memakan 3–5 hari dan rawan salah.',
      'Perubahan regulasi TER PPh 21 membingungkan tim HR.',
      'Absensi mudah dititipkan dan birokrasi cuti berbasis kertas.'
    ],
    solutions: [
      'Payroll engine otomatis yang menghasilkan slip gaji & rekap pajak.',
      'Absensi selfie GPS geofencing dengan deteksi lokasi palsu.',
      'Employee & Manager Self-Service untuk cuti, lembur, dan approval berjenjang.'
    ],
    features: [
      { title: 'Kalkulasi PPh 21 TER & BPJS', desc: 'Perhitungan pajak & jaminan sosial sesuai aturan terbaru.' },
      { title: 'Absensi GPS Geofencing', desc: 'Clock-in hanya di radius lokasi kerja, lengkap dengan foto.' },
      { title: 'Cuti, Izin & Lembur Mandiri', desc: 'Saldo cuti tervalidasi otomatis, approval 1-klik.' },
      { title: 'HR Analytics', desc: 'Turnover, biaya SDM per departemen, dan tren kehadiran.' }
    ]
  },
  {
    id: 'cultiva', name: 'Cultiva', vendor: 'abp', category: 'agro', color: '#1BA37A',
    tagline: 'Budidaya & Penjualan', sector: 'Perkebunan & Agrobisnis',
    onboarding: 25000000, monthly: 12500000, unit: 'Perusahaan', unitLabel: 'Per PT/Bulan',
    thumb: 0, rating: 4.8,
    desc: 'Kendalikan COGS per blok kebun, pantau lahan dengan sensor IoT, dan kelola rantai penjualan hingga ke buyer.',
    highlights: ['Kontrol COGS per blok', 'Monitoring IoT lahan', 'Traceability & sales order'],
    problems: [
      'Biaya pupuk, obat, dan tenaga harian tidak sinkron dengan hasil panen sehingga COGS bocor.',
      'Monitoring kelembapan tanah masih mengandalkan patroli manual.',
      'Estimasi panen meleset dari komitmen buyer.'
    ],
    solutions: [
      'Pengendalian HPP per blok lahan, termasuk saprotan & tenaga kerja.',
      'Integrasi sensor IoT & ambang batas alert untuk deteksi dini.',
      'Batch traceability, CRM buyer, sales order, dan invoice dalam satu sistem.'
    ],
    features: [
      { title: 'Pengendalian COGS per Blok', desc: 'Rencana vs realisasi biaya per komoditas dan area.' },
      { title: 'Monitoring IoT & Telemetri', desc: 'Sensor kelembapan, curah hujan, dan log alert.' },
      { title: 'Aktivitas Budidaya & Mandor', desc: 'Laporan lapangan via HP lengkap dengan foto bukti.' },
      { title: 'Kemitraan Plasma & Penjualan', desc: 'Bagi hasil transparan, sales pipeline, dan invoice.' }
    ]
  },
  {
    id: 'digisale', name: 'DigiSale', vendor: 'abp', category: 'retail', color: '#D98B2B',
    tagline: 'POS Toko & Head Office', sector: 'Retail & Toko Multi-Cabang',
    onboarding: 7500000, monthly: 1000000, unit: 'Toko', unitLabel: 'Per Toko/Bulan',
    thumb: 0, rating: 4.7,
    desc: 'Kasir offline-first yang tetap jalan saat internet mati, kontrol kasbon pelanggan, konversi satuan grosir–eceran, dan dashboard head office.',
    highlights: ['Kasir tetap jalan tanpa internet', 'Kontrol kasbon & piutang', 'Multi-cabang dari head office'],
    problems: [
      'Catatan kasbon pelanggan di buku saku sering lupa ditagih.',
      'Kasir cloud biasa berhenti saat internet mati sehingga pembeli antre.',
      'Konversi satuan Dus→Pcs atau Sak→Kg membuat stok selisih.'
    ],
    solutions: [
      'Manajemen piutang dengan batas kredit dan pengingat jatuh tempo.',
      'Arsitektur offline-first yang otomatis sinkron saat online.',
      'Konversi satuan bertingkat dan monitoring stok semua cabang.'
    ],
    features: [
      { title: 'Arsitektur Offline-First', desc: 'Jualan tanpa koneksi, data tersinkron otomatis.' },
      { title: 'Kasbon & Piutang', desc: 'Limit kredit, histori bayar, dan pengingat jatuh tempo.' },
      { title: 'Konversi Satuan Bertingkat', desc: 'Jual per sak, kg, dus, atau pcs tanpa selisih stok.' },
      { title: 'Head Office Multi-Cabang', desc: 'Omzet, laba, dan stok semua toko dari satu dashboard.' }
    ]
  },
  {
    id: 'servio', name: 'Servio', vendor: 'abp', category: 'service', color: '#1F9E6D',
    tagline: 'Penjadwalan Teknisi Pest Control', sector: 'Jasa Kebersihan & Pest Control',
    onboarding: 7500000, monthly: 100000, unit: 'User', unitLabel: 'Per User/Bulan',
    thumb: 0, rating: 4.8, defaultQty: 5,
    desc: 'Penjadwalan teknisi bebas bentrok, monitoring target kunjungan kontrak, aplikasi lapangan offline, dan portal klien.',
    highlights: ['Jadwal teknisi bebas bentrok', 'Warning SLA kontrak', 'Foto bukti & TTD digital'],
    problems: [
      'Kunjungan rutin terlewat tanpa disadari sehingga klien komplain.',
      'Teknisi tidak membawa bukti foto & tanda tangan pelanggan yang sah.',
      'Sulit mengelola jadwal banyak cabang dan rute harian tim.'
    ],
    solutions: [
      'Monitoring pemenuhan kontrak dengan peringatan dini H-7.',
      'Aplikasi mobile teknisi: checklist, foto sebelum/sesudah, TTD digital, offline.',
      'Web admin multi-cabang dan invoice otomatis dari pekerjaan terverifikasi.'
    ],
    features: [
      { title: 'Kalender Dispatch', desc: 'Alokasi tim per zona dan pencegahan jadwal bentrok.' },
      { title: 'Kontrak & Target Layanan', desc: 'Kuota kunjungan per bulan dan masa berlaku kontrak.' },
      { title: 'Aplikasi Teknisi Offline', desc: 'Laporan, foto, geotagging, dan TTD klien.' },
      { title: 'Portal Klien & Invoicing', desc: 'Klien unduh berita acara; tagihan terbit otomatis.' }
    ]
  },
  {
    id: 'ledgery', name: 'Ledgery', vendor: 'abp', category: 'enterprise', color: '#0EA5E9',
    tagline: 'Jurnal s.d. Laporan Keuangan', sector: 'Akuntansi & Keuangan',
    onboarding: 10000000, monthly: 3500000, unit: 'Perusahaan', unitLabel: 'Per PT/Bulan',
    thumb: 0, rating: 4.7,
    desc: 'Accounting engine multi-tenant: jurnal manual & via API, buku besar, subledger Kas/Bank, AP, AR, persediaan, aktiva tetap, dan laporan keuangan komprehensif.',
    highlights: ['Subledger AP, AR & Aktiva Tetap', 'Neraca, Laba Rugi, Arus Kas', 'Jurnal manual & via API'],
    problems: [
      'Transaksi dari aplikasi kasir, payroll, dan operasional tidak tersambung ke pembukuan.',
      'Laporan keuangan baru tersedia setelah rekap manual akhir bulan.',
      'Tidak ada kontrol review sebelum jurnal masuk buku besar.'
    ],
    solutions: [
      'API per tenant untuk menerima jurnal dari aplikasi mana pun, dengan nomor voucher otomatis.',
      'Laporan keuangan standar tersedia kapan saja.',
      'Kebijakan posting fleksibel: Auto-Post atau Approval Manual dengan audit trail.'
    ],
    features: [
      { title: 'Chart of Accounts per Tenant', desc: 'Aset, Liabilitas, Ekuitas, Pendapatan, Beban.' },
      { title: 'Jurnal & Buku Besar', desc: 'Validasi balance, jurnal penyesuaian & tutup buku.' },
      { title: 'Subledger Kas/Bank, AP, AR & Persediaan', desc: 'Buku pembantu kas & bank, hutang usaha (AP), piutang pelanggan (AR), dan mutasi persediaan.' },
      { title: 'Pengelolaan Aktiva Tetap', desc: 'Pencatatan aset tetap, perhitungan nilai buku, dan jadwal penyusutan depresiasi otomatis.' },
      { title: 'Laporan Keuangan', desc: 'Neraca, Laba Rugi, Arus Kas, dan Neraca Saldo.' },
      { title: 'Integrasi API Ber-versi', desc: 'Satu tenant dapat menerima jurnal dari banyak aplikasi.' }
    ]
  },
  {
    id: 'qrgen', name: 'QRGen', vendor: 'abp', category: 'utility', color: '#10B981',
    tagline: 'QR Code Generator', sector: 'Utilitas Gratis',
    onboarding: 0, monthly: 0, unit: 'Akun', unitLabel: 'Gratis', free: true,
    thumb: 0, rating: 4.9,
    desc: 'Buat QR Code resolusi tinggi dari URL apa pun, unduh PNG, atau cetak langsung. Gratis tanpa batas.',
    highlights: ['100% gratis', 'Unduh PNG resolusi tinggi', 'Cetak langsung'],
    problems: [
      'Generator QR online sering berbayar, memasang watermark, atau penuh iklan.',
      'Hasil QR resolusi rendah sulit dipindai saat dicetak.'
    ],
    solutions: [
      'Generator QR gratis tanpa watermark dan tanpa batas kuota.',
      'Error correction level H dan ekspor PNG dengan margin rapi.'
    ],
    features: [
      { title: 'Instan & Client-Side', desc: 'QR langsung muncul saat Anda mengetik URL.' },
      { title: 'Unduh PNG', desc: 'Latar putih bersih, siap ditempel di desain.' },
      { title: 'Cetak Langsung', desc: 'Mode print untuk meja kasir, gudang, atau pengumuman.' },
      { title: 'Koreksi Kesalahan Tinggi', desc: 'Tetap terbaca meski dicetak kecil.' }
    ]
  },
  {
    id: 'pph21', name: 'Kalkulator PPh 21 TER', vendor: 'abp', category: 'utility', color: '#2563EB',
    tagline: 'Hitung Pajak Gaji & TER PP 58/2023', sector: 'Utilitas Gratis',
    onboarding: 0, monthly: 0, unit: 'Simulasi', unitLabel: 'Gratis', free: true,
    thumb: 0, rating: 4.9,
    desc: 'Kalkulator online interaktif untuk menghitung potongan pajak PPh 21 bulanan karyawan secara instan sesuai skema Tarif Efektif Rata-rata (TER) PP 58/2023 & PMK 168/2023.',
    highlights: ['100% gratis tanpa login', 'Sesuai PP 58/2023 & PMK 168/2023', 'Mendukung PTKP TK/0 s.d K/3'],
    problems: [
      'Perubahan aturan TER PPh 21 membuat staf HR dan pemilik bisnis bingung menentukan tarif pajak karyawan.',
      'Menghitung tabel TER manual di Excel rawan salah kategori (TER A, B, atau C).',
      'Karyawan kesulitan memprediksi potongan pajak dan take home pay bersih mereka.'
    ],
    solutions: [
      'Kalkulasi otomatis kategori TER (A, B, C) hanya dengan memilih status PTKP.',
      'Penentuan persentase tarif efektif dan potongan nominal pajak sebulan secara instan.',
      'Estimasi gaji bersih (take home pay) transparan dan akurat.'
    ],
    features: [
      { title: 'Tabel TER PP 58/2023 Lengkap', desc: 'Mencakup seluruh rentang penghasilan bruto dan kategori TER A, B, C.' },
      { title: 'Kalkulasi Real-Time', desc: 'Hasil potongan pajak langsung muncul otomatis begitu nominal gaji diketik.' },
      { title: 'Estimasi Take Home Pay', desc: 'Rincian gaji bruto, persentase TER, nominal potongan pajak, dan gaji bersih.' },
      { title: 'Integrasi dengan Rekan HRIS', desc: 'Tersedia opsi implementasi payroll otomatis untuk seluruh karyawan perusahaan.' }
    ]
  },
  {
    id: 'eklesia', name: 'CMS Eklesia', vendor: 'abp', category: 'community', color: '#E8862B',
    tagline: 'Manajemen Gereja', sector: 'Keagamaan / Gereja',
    onboarding: 12000000, monthly: 1400000, unit: 'Gereja', unitLabel: 'Per Gereja/Bulan',
    thumb: 0, rating: 4.9,
    desc: 'Data jemaat & penggembalaan, keuangan persembahan multi-kantong, jadwal pelayan, presensi, komsel, dan aplikasi jemaat.',
    highlights: ['Keuangan persembahan transparan', 'Kartu jemaat & lawatan', 'Jadwal pelayan bebas bentrok'],
    problems: [
      'Pencatatan persembahan dan persepuluhan rawan selisih antara majelis dan pengurus.',
      'Data jemaat tercecer sehingga gembala sulit memantau jemaat yang butuh kunjungan.',
      'Jadwal pelayan ibadah sering bentrok atau lupa dikonfirmasi.'
    ],
    solutions: [
      'Keuangan multi-kategori dengan laporan kas otomatis untuk rapat majelis.',
      'Database penggembalaan dengan pengingat ulang tahun & deteksi absen beruntun.',
      'Penjadwalan pelayan dengan pengingat H-3 dan H-1.'
    ],
    features: [
      { title: 'Dashboard Pelayanan', desc: 'Statistik jemaat, kehadiran, dan persembahan.' },
      { title: 'Keuangan & Persembahan', desc: 'Persepuluhan, pembangunan, diakonia, QRIS/transfer.' },
      { title: 'Presensi & Komsel', desc: 'Presensi QR dan pelaporan kelompok sel.' },
      { title: 'Aplikasi Jemaat', desc: 'Renungan, warta, permohonan doa, kartu anggota digital.' }
    ]
  },
  {
    id: 'akadex', name: 'Akadex', vendor: 'abp', category: 'edu', color: '#6366F1',
    tagline: 'Sistem Akademik Perguruan Tinggi', sector: 'Perguruan Tinggi',
    onboarding: 18000000, monthly: 2750000, unit: 'Perguruan Tinggi', unitLabel: 'Per PT/Bulan',
    thumb: 0, rating: 4.8,
    desc: 'SIAKAD multi-tenant untuk kampus kecil–menengah: KRS, presensi, nilai & KHS, tagihan SPP, dan sinkronisasi Neo Feeder PDDIKTI.',
    highlights: ['KRS online & perwalian', 'Nilai, DPNA, EDOM & KHS', 'Sinkronisasi Neo Feeder PDDIKTI'],
    problems: [
      'SIAKAD enterprise terlalu mahal untuk sekolah tinggi kecil.',
      'Data akademik masih dikelola di Excel dan kertas.',
      'Pelaporan PDDIKTI memakan waktu karena data harus disiapkan ulang.'
    ],
    solutions: [
      'Langganan terjangkau dengan implementasi dalam hitungan hari.',
      'Siklus semester lengkap: tahun akademik, KRS, presensi, nilai, KHS.',
      'Validasi & sinkronisasi Neo Feeder langsung dari sistem.'
    ],
    features: [
      { title: 'Portal Multi-Peran', desc: 'Admin akademik, keuangan, dosen, mahasiswa, pimpinan.' },
      { title: 'KRS & Perwalian', desc: 'Validasi SKS, prasyarat, bentrok jadwal, approval Dosen PA.' },
      { title: 'Keuangan Mahasiswa', desc: 'Tagihan SPP massal, verifikasi kasir, kwitansi PDF.' },
      { title: 'Integrasi PDDIKTI', desc: 'Pre-validasi data dan push ke Neo Feeder.' }
    ]
  },
  {
    id: 'rtnet', name: 'RTnet', vendor: 'abp', category: 'community', color: '#C7973F',
    tagline: 'Aplikasi Pengurus & Warga RT', sector: 'Komunitas RT/RW',
    onboarding: 2500000, monthly: 150000, unit: 'RT', unitLabel: 'Per RT/Bulan',
    thumb: 0, rating: 4.8,
    desc: 'Iuran warga transparan, surat pengantar digital, dan data warga yang aman saat pergantian pengurus.',
    highlights: ['Iuran & kas transparan', 'Surat pengantar digital', 'Serah terima pengurus mudah'],
    problems: [
      'Buku iuran sering terselip, rawan salah hitung, dan menagih pintu ke pintu kurang nyaman.',
      'Warga butuh surat pengantar mendadak saat Pak RT tidak di rumah.',
      'Data warga dan catatan kas hilang saat pergantian pengurus.'
    ],
    solutions: [
      'Warga bayar iuran dari HP, bendahara verifikasi 1-klik, laporan kas terbuka.',
      'Surat pengantar diajukan online dan disetujui RT secara digital.',
      'Data KK & kas tersimpan di cloud dan pindah utuh ke pengurus baru.'
    ],
    features: [
      { title: 'Aplikasi Warga', desc: 'Tagihan, upload bukti transfer, ajukan surat.' },
      { title: 'Modul Bendahara', desc: 'Verifikasi pembayaran dan buku kas otomatis.' },
      { title: 'Modul Ketua RT', desc: 'Approval surat, data KK, dan manajemen pengurus.' },
      { title: 'Laporan Transparan', desc: 'Rekap kas siap dibagikan ke grup warga.' }
    ]
  },
  {
    id: 'bengkelio', name: 'BengkelIO', vendor: 'abp', category: 'retail', color: '#F97316',
    tagline: 'Aplikasi Bengkel Kecil', sector: 'Bengkel Motor & Mobil',
    onboarding: 1000000, monthly: 150000, unit: 'Bengkel', unitLabel: 'Per Bengkel/Bulan',
    thumb: 0, rating: 4.7,
    desc: 'Work order servis, kasir, stok sparepart, riwayat kendaraan per plat, dan cetak struk thermal dari HP.',
    highlights: ['Transaksi servis < 1 menit', 'Cetak struk thermal dari HP', 'Bisa dipakai offline'],
    problems: [
      'Nota tulis tangan membuat riwayat servis kendaraan tidak tercatat.',
      'Stok sparepart selisih atau habis tanpa disadari.',
      'Omzet dan laba sulit direkap.'
    ],
    solutions: [
      'Cari plat nomor untuk melihat riwayat servis dan KM terakhir.',
      'Stok sparepart terpotong otomatis dengan peringatan stok minimum.',
      'Dashboard omzet, laba kotor, piutang, dan kinerja mekanik.'
    ],
    features: [
      { title: 'Work Order Servis', desc: 'Status Antri → Dikerjakan → Selesai → Dibayar.' },
      { title: 'Kasir & Jual Cepat', desc: 'Tunai, transfer, QRIS statis, atau hutang.' },
      { title: 'Struk Thermal 58/80mm', desc: 'Bluetooth, cetak browser, atau bagikan PDF ke WhatsApp.' },
      { title: 'Offline & Sinkronisasi', desc: 'Tetap jalan saat sinyal jelek.' }
    ]
  },
  {
    id: 'kiosio', name: 'KiosIO', vendor: 'abp', category: 'retail', color: '#8B5CF6',
    tagline: 'Aplikasi Kios HP', sector: 'Kios & Konter Handphone',
    onboarding: 1500000, monthly: 350000, unit: 'Kios', unitLabel: 'Per Kios/Bulan',
    thumb: 0, rating: 4.8,
    desc: 'Jual HP & aksesoris, beli HP bekas/trade-in, tiket servis, stok per IMEI, serta pulsa & PPOB dalam satu aplikasi.',
    highlights: ['Stok HP per IMEI', 'Trade-in dengan checklist', 'Servis + pulsa & PPOB'],
    problems: [
      'Stok HP dicatat sebagai jumlah saja padahal tiap unit beda IMEI, kondisi, dan modal.',
      'Beli HP bekas berisiko: IMEI diblokir, barang curian, kondisi tidak sesuai.',
      'Status servis tidak jelas dan laba sulit dihitung.'
    ],
    solutions: [
      'Pelacakan unit per IMEI dengan harga modal dan status masing-masing.',
      'Wizard pembelian dengan checklist pemeriksaan dan cek duplikat IMEI.',
      'Tiket servis dengan QR tracking dan laporan laba per transaksi.'
    ],
    features: [
      { title: 'POS HP & Aksesoris', desc: 'Scan IMEI/barcode, garansi toko tercetak di struk.' },
      { title: 'Beli dari Pelanggan', desc: 'Checklist unit, bukti pembelian, kas keluar otomatis.' },
      { title: 'Tiket Servis', desc: 'Status, sparepart, garansi servis, notifikasi pelanggan.' },
      { title: 'Pulsa, Data & PPOB', desc: 'Produk digital langsung dari layar kasir.' }
    ]
  },
  {
    id: 'airocr', name: 'AirOCR', vendor: 'abp', category: 'enterprise', color: '#0284C7',
    tagline: 'API OCR & Barcode Label Cargo Airfreight', sector: 'Logistik & Kargo Udara (API)',
    onboarding: 0, monthly: 750, unit: 'API Call', unitLabel: 'Per Success API Call',
    payPerUse: true,
    thumb: 0, rating: 4.9,
    desc: 'Layanan pembacaan label cargo airfreight (AWB, HAWB & handling label) yang mengembalikan format JSON terstruktur siap pakai untuk aplikasi tenant.',
    highlights: ['Output JSON terstruktur instan', 'Billing Rp 750 / success API call', 'Bebas biaya jika foto buram (blur)'],
    problems: [
      'Input manual nomor AWB, HAWB, koli, dan bandara tujuan di gudang kargo rawan salah ketik dan menghambat antrean X-Ray screening.',
      'Label kargo sering terlipat, miring, atau memiliki beragam format standar maskapai dan forwarder global.',
      'Biaya lisensi OCR enterprise konvensional mahal dengan komitmen bulanan tinggi meski volume kargo sedang fluktuatif.'
    ],
    solutions: [
      'Ekstraksi otomatis AWB (validasi Modulo-7), HAWB, jumlah koli, dan rute bandara ke format JSON siap pakai dalam hitungan detik.',
      'Pipeline gabungan multi-rotation barcode decoder (ZXing) dan AI Vision dengan deteksi ketajaman gambar (Laplacian blur detection).',
      'Skema Pay-per-Success API Call Rp 750 tanpa biaya bulanan tetap; gratis (Rp 0) bila foto ditolak karena terlalu buram.'
    ],
    features: [
      { title: 'Output JSON Siap Integrasi', desc: 'Mengembalikan AWB, HAWB, total koli, kode bandara IATA, handling code, dan skor confidence per field.' },
      { title: 'Multi-Rotation Barcode & AI OCR', desc: 'Membaca barcode 0°/90°/180°/270° sekaligus ekstraksi teks cerdas dengan validasi checksum Modulo-7.' },
      { title: 'Billing Per Success API Call', desc: 'Hanya Rp 750 per panggilan API sukses. Foto buram (IMAGE_TOO_BLURRY) tidak dikenakan biaya (Rp 0).' },
      { title: 'Idempotency & Webhook Real-Time', desc: 'Bebas tagihan ganda saat retry jaringan (Idempotency-Key) serta notifikasi webhook ber-signature HMAC-SHA256.' }
    ]
  }
];

const BILLING_PERIODS = [
  { months: 1, label: '1 Bulan' },
  { months: 3, label: '3 Bulan' },
  { months: 6, label: '6 Bulan' },
  { months: 12, label: '12 Bulan' }
];

let productsContent = {};
let leadsData = [];
let mpState = { search: '', category: 'all', vendor: 'all', sort: 'featured', page: 1, pageSize: 6 };
let selectedPayment = 'transfer';

/* ==========================================
 * UTIL
 * ========================================== */
const rupiah = (n) => 'Rp ' + Math.round(n || 0).toLocaleString('id-ID');
const getProduct = (id) => PRODUCTS.find(p => p.id === id);
const getVendor = (p) => VENDORS[p.vendor] || { name: p.vendor, verified: false };
const getDemoLinks = (p) => {
  if (!p) return [];
  const entry = DEMO_URLS[p.id] || p.demoUrl;
  if (!entry) return [];
  if (typeof entry === 'string') {
    const trimmed = entry.trim();
    return trimmed ? [{ label: 'Live Demo', sublabel: 'Aplikasi Web', url: trimmed, icon: '🚀' }] : [];
  }
  if (Array.isArray(entry)) {
    return entry.filter(item => item && item.url);
  }
  return [];
};

const getDemoUrl = (p) => {
  const links = getDemoLinks(p);
  return links.length ? links[0].url : '';
};

function renderDemoCardAction(p) {
  if (isGatedDemo(p)) {
    const unlocked = isDemoUnlocked(p.id);
    return `<button type="button" class="btn btn-emerald btn-xs full-width" style="margin-top:8px;" onclick="openGatedDemoModal('${p.id}')">${unlocked ? '🔓 Buka Live Demo ↗' : '🔒 Preview &amp; Akses Demo →'}</button>`;
  }
  const links = getDemoLinks(p);
  if (!links.length) return '';
  if (links.length === 1) {
    const isHash = links[0].url.startsWith('#');
    const label = links[0].label || 'Live Demo';
    const icon = links[0].icon || '🚀';
    const arrow = isHash ? '→' : '↗';
    const target = isHash ? '' : 'target="_blank" rel="noopener"';
    return `<a href="${escapeHtml(links[0].url)}" ${target} class="btn btn-emerald btn-xs full-width" style="margin-top:8px;">${icon} ${escapeHtml(label)} ${arrow}</a>`;
  }
  return `
    <div class="demo-split-wrap" style="margin-top:8px;">
      <button type="button" class="btn btn-emerald btn-xs full-width demo-split-btn" id="demo-btn-${p.id}" onclick="toggleDemoExpand('${p.id}')">
        <span>🚀 Akses Demo &amp; Docs (${links.length})</span>
        <span class="demo-caret">▾</span>
      </button>
      <div class="demo-expand-pane" id="demo-pane-${p.id}">
        ${links.map(l => {
          const isHash = l.url.startsWith('#');
          const target = isHash ? '' : 'target="_blank" rel="noopener"';
          const arrow = isHash ? '→' : '↗';
          return `
          <a href="${escapeHtml(l.url)}" ${target} class="demo-expand-item">
            <span class="demo-expand-icon">${l.icon || '🚀'}</span>
            <div class="demo-expand-body">
              <span class="demo-expand-label">${escapeHtml(l.label)} ${arrow}</span>
              ${l.sublabel ? `<span class="demo-expand-sub">${escapeHtml(l.sublabel)}</span>` : ''}
            </div>
          </a>
        `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderDemoDetailAction(p) {
  if (isGatedDemo(p)) {
    const unlocked = isDemoUnlocked(p.id);
    const hasVideo = Boolean((VIDEO_WALKTHROUGHS[p.id] || '').trim());
    return `
      <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
        <button type="button" class="btn btn-primary btn-sm" onclick="const el=document.getElementById('pdp-guided-tour'); if(el) el.scrollIntoView({behavior:'smooth'});">
          ${hasVideo ? '🎬 Video &amp; Guided Tour' : '🧭 Interactive Guided Tour'} ↓
        </button>
        <button type="button" class="btn btn-emerald btn-sm" onclick="openGatedDemoModal('${p.id}')">
          ${unlocked ? `🔓 Buka Live Demo ${escapeHtml(p.name)} ↗` : `🔒 Buka Akses Live Demo ${escapeHtml(p.name)} →`}
        </button>
      </div>
    `;
  }
  const links = getDemoLinks(p);
  if (!links.length) return '';
  if (links.length === 1) {
    const isHash = links[0].url.startsWith('#');
    const label = links[0].label || 'Buka Live Demo';
    const icon = links[0].icon || '🚀';
    const arrow = isHash ? '→' : '↗';
    const target = isHash ? '' : 'target="_blank" rel="noopener"';
    return `<div style="margin-top:14px;"><a href="${escapeHtml(links[0].url)}" ${target} class="btn btn-emerald btn-sm">${icon} ${escapeHtml(label)} ${escapeHtml(p.name)} ${arrow}</a></div>`;
  }
  return `
    <div class="pdp-demo-multi-box" style="margin-top:18px;">
      <div class="pdp-demo-multi-title">🚀 Tersedia ${links.length} Akses Live Demo Langsung:</div>
      <div class="pdp-demo-cards-grid">
        ${links.map(l => {
          const isHash = l.url.startsWith('#');
          const target = isHash ? '' : 'target="_blank" rel="noopener"';
          const arrow = isHash ? '→' : '↗';
          return `
          <a href="${escapeHtml(l.url)}" ${target} class="pdp-demo-card-item">
            <div class="pdp-demo-card-icon">${l.icon || '🚀'}</div>
            <div class="pdp-demo-card-text">
              <div class="pdp-demo-card-label">${escapeHtml(l.label)} ${arrow}</div>
              ${l.sublabel ? `<div class="pdp-demo-card-desc">${escapeHtml(l.sublabel)}</div>` : ''}
            </div>
          </a>
        `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderDemoBuyboxAction(p) {
  if (isGatedDemo(p)) {
    const unlocked = isDemoUnlocked(p.id);
    return `<button type="button" class="btn btn-emerald full-width" style="margin-top:10px;" onclick="openGatedDemoModal('${p.id}')">${unlocked ? '🔓 Buka Live Demo Aplikasi ↗' : '🔒 Buka Akses Live Demo →'}</button>`;
  }
  const links = getDemoLinks(p);
  if (!links.length) return '';
  if (links.length === 1) {
    const isHash = links[0].url.startsWith('#');
    const label = links[0].label || 'Coba Live Demo Aplikasi';
    const icon = links[0].icon || '🚀';
    const arrow = isHash ? '→' : '↗';
    const target = isHash ? '' : 'target="_blank" rel="noopener"';
    return `<a href="${escapeHtml(links[0].url)}" ${target} class="btn btn-emerald full-width" style="margin-top:10px;">${icon} ${escapeHtml(label)} ${arrow}</a>`;
  }
  return `
    <div style="margin-top:10px; display:flex; flex-direction:column; gap:6px;">
      ${links.map(l => {
        const isHash = l.url.startsWith('#');
        const target = isHash ? '' : 'target="_blank" rel="noopener"';
        const arrow = isHash ? '→' : '↗';
        return `
        <a href="${escapeHtml(l.url)}" ${target} class="btn btn-emerald btn-xs full-width" style="display:flex; align-items:center; justify-content:center; gap:6px;">
          <span>${l.icon || '🚀'}</span>
          <span>${escapeHtml(l.label)}: <strong>${escapeHtml(l.sublabel || p.name)}</strong> ${arrow}</span>
        </a>
      `;
      }).join('')}
    </div>
  `;
}

function renderDemoPricelistAction(p) {
  if (isGatedDemo(p)) {
    const unlocked = isDemoUnlocked(p.id);
    return `<button type="button" class="btn btn-outline btn-xs" onclick="openGatedDemoModal('${p.id}')">${unlocked ? '🔓 Demo ↗' : '🔒 Demo'}</button>`;
  }
  const links = getDemoLinks(p);
  if (!links.length) return '';
  if (links.length === 1) {
    const isHash = links[0].url.startsWith('#');
    const label = links[0].label || 'Demo';
    const icon = links[0].icon || '';
    const arrow = isHash ? '→' : '↗';
    const target = isHash ? '' : 'target="_blank" rel="noopener"';
    return `<a href="${escapeHtml(links[0].url)}" ${target} class="btn btn-outline btn-xs">${icon ? icon + ' ' : ''}${escapeHtml(label)} ${arrow}</a>`;
  }
  return links.map(l => {
    const isHash = l.url.startsWith('#');
    const target = isHash ? '' : 'target="_blank" rel="noopener"';
    const arrow = isHash ? '→' : '↗';
    return `
    <a href="${escapeHtml(l.url)}" ${target} class="btn btn-outline btn-xs" title="${escapeHtml(l.sublabel || l.label)}">
      ${l.icon || ''} ${escapeHtml(l.label)} ${arrow}
    </a>
  `;
  }).join(' ');
}

window.toggleDemoExpand = function (id) {
  const pane = document.getElementById(`demo-pane-${id}`);
  const btn = document.getElementById(`demo-btn-${id}`);
  if (!pane) return;
  const isOpen = pane.classList.contains('open');
  document.querySelectorAll('.demo-expand-pane.open').forEach(p => p.classList.remove('open'));
  document.querySelectorAll('.demo-split-btn.active').forEach(b => b.classList.remove('active'));
  if (!isOpen) {
    pane.classList.add('open');
    if (btn) btn.classList.add('active');
  }
};

function escapeHtml(text) {
  if (text === undefined || text === null) return '';
  return String(text).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m]));
}

const ASSET_VERSION = '20261114-1';

function productImages(p) {
  const imgs = (productsContent[p.id] && productsContent[p.id].images) || [];
  return imgs.map(src => src.includes('?') ? src : `${src}?v=${ASSET_VERSION}`);
}

function productThumb(p) {
  const imgs = productImages(p);
  return imgs[p.thumb] || imgs[0] || '';
}

function showToast(msg) {
  const c = document.getElementById('toast-container');
  if (!c) return;
  const t = document.createElement('div');
  t.className = 'toast-item';
  t.innerHTML = `✓ ${escapeHtml(msg)}`;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

/* ==========================================
 * INIT & ROUTER
 * ========================================== */
document.addEventListener('DOMContentLoaded', async () => {
  setupNavigation();
  await loadProductContentData();
  updateCartBadge();
  handleRouting();
  window.addEventListener('hashchange', handleRouting);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeImageModal(); closeDemoModal(); closeVendorModal(); closeGatedDemoModal(); closeCartDrawer();
  }
});

window.handleBackdropClick = function (event) {
  if (event.target.classList.contains('modal-backdrop')) {
    closeImageModal(); closeDemoModal(); closeVendorModal(); closeGatedDemoModal();
  }
};

async function loadProductContentData() {
  try {
    const res = await fetch(`assets/products_content.json?v=${ASSET_VERSION}`, { cache: 'no-store' });
    if (res.ok) productsContent = await res.json();
  } catch (err) {
    console.warn('products_content.json tidak dapat dimuat:', err);
  }
}

function setupNavigation() {
  const toggle = document.getElementById('mobile-toggle');
  const links = document.getElementById('nav-links');
  if (toggle && links) toggle.addEventListener('click', () => links.classList.toggle('open'));
  document.querySelectorAll('#nav-links a').forEach(a => a.addEventListener('click', () => links && links.classList.remove('open')));

  // Sinkronkan topbar & footer di index.html dengan CONFIG agar cukup ubah 1 tempat di CONFIG
  const topbarRight = document.querySelector('.topbar-right');
  if (topbarRight) {
    topbarRight.innerHTML = `
      <a href="mailto:${CONFIG.email}">✉️ ${escapeHtml(CONFIG.email)}</a>
      <span class="sep">•</span>
      <a href="https://wa.me/${CONFIG.phoneWA}" target="_blank">📞 ${escapeHtml(CONFIG.phoneDisplay)}</a>
    `;
  }
  const footerContact = document.querySelector('.footer-contact-mini');
  if (footerContact) {
    footerContact.innerHTML = `
      ${CONFIG.address ? `<div>📍 ${escapeHtml(CONFIG.address)}</div>` : ''}
      <div>✉️ <a href="mailto:${CONFIG.email}">${escapeHtml(CONFIG.email)}</a></div>
      <div>📞 <a href="https://wa.me/${CONFIG.phoneWA}" target="_blank">${escapeHtml(CONFIG.phoneDisplay)}</a></div>
    `;
  }
}

function handleRouting() {
  const hash = window.location.hash || '#home';
  const view = document.getElementById('app-view');
  const route = hash.replace('#', '').split('/')[0] || 'home';

  document.querySelectorAll('.nav-item').forEach(i => i.classList.toggle('active', i.dataset.route === route));

  let pageTitle = 'ABP SaaS Marketplace — PT. Anugerah Bakti Prima';

  if (hash.startsWith('#produk/')) {
    const prodId = hash.replace('#produk/', '');
    renderProductPage(view, prodId);
    const prod = getProduct(prodId);
    if (prod) pageTitle = `${prod.name} — ${prod.tagline} | ABP`;
  }
  else if (hash.startsWith('#invoice/')) {
    const invNo = decodeURIComponent(hash.replace('#invoice/', ''));
    renderInvoicePage(view, invNo);
    pageTitle = `Invoice #${invNo} | ABP`;
  }
  else if (route === 'pricelist') {
    renderPricelistPage(view);
    pageTitle = 'Daftar Harga Semua Produk SaaS | ABP';
  }
  else if (route === 'kalkulator-pph21') {
    renderPph21CalculatorPage(view);
    pageTitle = 'Kalkulator PPh 21 TER (PP 58/2023) | Free Tool ABP';
  }
  else if (route === 'docs' || hash.startsWith('#docs/')) {
    renderAirOcrDocsPage(view);
    pageTitle = 'Dokumentasi API AirOCR — Spesifikasi & Integrasi | ABP';
  }
  else if (route === 'vendor') {
    renderVendorPage(view);
    pageTitle = 'Program Mitra Vendor SaaS | ABP';
  }
  else if (route === 'kontak') {
    renderContactPage(view);
    pageTitle = 'Hubungi Tim Penjualan & Dukungan | ABP';
  }
  else if (route === 'checkout') {
    renderCheckoutPage(view);
    pageTitle = 'Keranjang & Checkout Langganan | ABP';
  }
  else if (route === 'admin') {
    renderAdminPage(view);
    pageTitle = 'Portal Admin & Pesanan | ABP';
  }
  else {
    renderHomePage(view);
    pageTitle = 'ABP SaaS Marketplace — Etalase Aplikasi Bisnis & Institusi';
  }

  document.title = pageTitle;

  // Kirim page_view ke GA4 saat hash URL berubah
  if (typeof gtag === 'function') {
    gtag('event', 'page_view', {
      page_title: pageTitle,
      page_location: window.location.href,
      page_path: window.location.pathname + window.location.hash
    });
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==========================================
 * CART (localStorage)
 * ========================================== */
function getCart() {
  try { return JSON.parse(localStorage.getItem('abp_cart') || '[]'); } catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('abp_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawer();
}

function lineTotals(item) {
  const p = getProduct(item.id);
  if (!p) return { onboarding: 0, subscription: 0, total: 0 };
  const onboarding = item.onboarding ? p.onboarding : 0;
  const subscription = p.monthly * item.qty * item.months;
  return { onboarding, subscription, total: onboarding + subscription };
}

function cartTotals(cart = getCart()) {
  return cart.reduce((acc, item) => {
    const t = lineTotals(item);
    acc.onboarding += t.onboarding;
    acc.subscription += t.subscription;
    acc.total += t.total;
    return acc;
  }, { onboarding: 0, subscription: 0, total: 0 });
}

window.addToCart = function (id, opts = {}) {
  const p = getProduct(id);
  if (!p) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  const qty = Math.max(1, parseInt(opts.qty || p.defaultQty || 1, 10));
  const months = parseInt(opts.months || 1, 10);
  const onboarding = opts.onboarding !== undefined ? !!opts.onboarding : !p.free;

  if (existing) {
    Object.assign(existing, { qty, months, onboarding });
  } else {
    cart.push({ id, qty, months, onboarding });
  }
  saveCart(cart);
  showToast(`${p.name} ditambahkan ke keranjang`);
  if (opts.openDrawer !== false) openCartDrawer();
};

window.buyNow = function (id, opts = {}) {
  addToCart(id, { ...opts, openDrawer: false });
  window.location.hash = '#checkout';
};

window.removeFromCart = function (id) {
  saveCart(getCart().filter(i => i.id !== id));
  if (location.hash === '#checkout') renderCheckoutPage(document.getElementById('app-view'));
};

window.updateCartItem = function (id, field, value) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  if (field === 'qty') item.qty = Math.max(1, parseInt(value, 10) || 1);
  if (field === 'months') item.months = parseInt(value, 10) || 1;
  if (field === 'onboarding') item.onboarding = !!value;
  saveCart(cart);
  if (location.hash === '#checkout') renderCheckoutSummary();
};

function updateCartBadge() {
  const badge = document.getElementById('cart-count-badge');
  if (badge) badge.textContent = getCart().length;
}

window.openCartDrawer = function () {
  renderCartDrawer();
  document.getElementById('cart-drawer-backdrop').classList.add('open');
};
window.closeCartDrawer = function () {
  const el = document.getElementById('cart-drawer-backdrop');
  if (el) el.classList.remove('open');
};
window.toggleCartDrawer = function () {
  const el = document.getElementById('cart-drawer-backdrop');
  el.classList.contains('open') ? closeCartDrawer() : openCartDrawer();
};
window.handleCartBackdropClick = function (e) {
  if (e.target.id === 'cart-drawer-backdrop') closeCartDrawer();
};

function cartItemControlsHTML(item, compact = false) {
  const p = getProduct(item.id);
  const t = lineTotals(item);
  if (p.free) {
    return `<div style="font-size:13px; color:var(--emerald-dark); font-weight:700;">Produk gratis — aktivasi akun tanpa biaya</div>`;
  }
  return `
    <div class="field-row" style="gap:10px; margin-top:6px;">
      <div class="field">
        <label>Jumlah ${escapeHtml(p.unit)}</label>
        <input type="number" min="1" value="${item.qty}" onchange="updateCartItem('${p.id}','qty',this.value)">
      </div>
      <div class="field">
        <label>Periode Bayar</label>
        <select onchange="updateCartItem('${p.id}','months',this.value)">
          ${BILLING_PERIODS.map(b => `<option value="${b.months}" ${b.months === item.months ? 'selected' : ''}>${b.label}</option>`).join('')}
        </select>
      </div>
    </div>
    <label style="display:flex; gap:8px; align-items:center; font-size:12.5px; margin-top:10px; cursor:pointer;">
      <input type="checkbox" ${item.onboarding ? 'checked' : ''} onchange="updateCartItem('${p.id}','onboarding',this.checked)" style="accent-color:var(--primary);">
      Onboarding & Migrasi Data (sekali bayar) — ${rupiah(p.onboarding)}
    </label>
    <div style="display:flex; justify-content:space-between; margin-top:10px; font-size:13px;">
      <span style="color:var(--ink-muted);">${rupiah(p.monthly)} × ${item.qty} ${escapeHtml(p.unit)} × ${item.months} bln</span>
      <strong class="mono">${rupiah(t.total)}</strong>
    </div>`;
}

function renderCartDrawer() {
  const body = document.getElementById('cart-drawer-items');
  const footer = document.getElementById('cart-drawer-footer');
  if (!body || !footer) return;
  const cart = getCart();

  if (cart.length === 0) {
    body.innerHTML = `
      <div style="text-align:center; padding:60px 10px; color:var(--ink-muted);">
        <div style="font-size:42px; margin-bottom:10px;">🛒</div>
        <strong style="color:var(--ink);">Keranjang masih kosong</strong>
        <p style="font-size:13.5px;">Jelajahi etalase dan pilih aplikasi SaaS yang Anda butuhkan.</p>
        <a href="#home" class="btn btn-primary btn-sm" onclick="closeCartDrawer()">Lihat Etalase</a>
      </div>`;
    footer.innerHTML = '';
    return;
  }

  body.innerHTML = cart.map(item => {
    const p = getProduct(item.id);
    if (!p) return '';
    return `
      <div class="cart-item-card">
        <div class="cart-item-top">
          <div>
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="dd-dot" style="background:${p.color};"></span>
              <strong>${escapeHtml(p.name)}</strong>
            </div>
            <small style="color:var(--ink-light);">${escapeHtml(p.tagline)} · ${escapeHtml(getVendor(p).name)}</small>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart('${p.id}')">Hapus</button>
        </div>
        ${cartItemControlsHTML(item)}
      </div>`;
  }).join('');

  const t = cartTotals(cart);
  footer.innerHTML = `
    <div class="buy-breakdown" style="background:#fff; border:1px solid var(--line);">
      <div class="buy-breakdown-row"><span>Onboarding & Migrasi</span><span class="mono">${rupiah(t.onboarding)}</span></div>
      <div class="buy-breakdown-row"><span>Langganan Cloud</span><span class="mono">${rupiah(t.subscription)}</span></div>
      <div class="buy-breakdown-total"><span>Total</span><span class="mono">${rupiah(t.total)}</span></div>
    </div>
    <a href="#checkout" class="btn btn-primary full-width" onclick="closeCartDrawer()">Lanjut ke Checkout →</a>`;
}

/* ==========================================
 * 1. ETALASE (HOME)
 * ========================================== */
function renderHomePage(container) {
  const paidCount = PRODUCTS.filter(p => !p.free).length;
  const freeCount = PRODUCTS.filter(p => p.free).length;
  const minMonthly = Math.min(...PRODUCTS.filter(p => !p.free && !p.comingSoon && !p.payPerUse).map(p => p.monthly));
  const vendorCount = Object.keys(VENDORS).length;

  container.innerHTML = `
    <section class="mp-hero">
      <div class="wrap mp-hero-grid">
        <div>
          <div class="mp-eyebrow">● Marketplace SaaS Multi-Vendor Indonesia</div>
          <h1>Temukan aplikasi <span>siap pakai</span> untuk instansi, komunitas, kampus & bisnis Anda.</h1>
          <p class="lede">Bandingkan fitur, lihat tampilan aplikasi, pilih jumlah lisensi, lalu checkout. Langganan cloud sudah termasuk maintenance, tanpa beli server.</p>
          <div class="mp-hero-badges">
            <span class="mp-trust-pill">☁️ Cloud + maintenance</span>
            <span class="mp-trust-pill">🧾 Invoice resmi</span>
            <span class="mp-trust-pill">🛠️ Onboarding & migrasi data</span>
            <span class="mp-trust-pill">✅ Vendor terverifikasi</span>
          </div>
        </div>
        <div class="mp-hero-card">
          <div class="mp-hero-card-stats">
            <div class="mp-stat-box"><b>${PRODUCTS.length}</b><span>Produk di etalase</span></div>
            <div class="mp-stat-box"><b>${vendorCount}</b><span>Vendor terverifikasi</span></div>
            <div class="mp-stat-box"><b>${rupiah(minMonthly).replace('Rp ', 'Rp')}</b><span>Langganan mulai /bulan</span></div>
            <div class="mp-stat-box"><b>${paidCount} + ${freeCount}</b><span>Berbayar + gratis</span></div>
          </div>
          <div class="vendor-callout-Mini">
            <span>Punya produk SaaS? Jual di marketplace ini.</span>
            <a href="#vendor" class="btn btn-xs btn-primary">Jadi Vendor</a>
          </div>
        </div>
      </div>
    </section>

    <div class="wrap mp-toolbar-wrap">
      <div class="mp-toolbar">
        <div class="mp-search-row">
          <div class="search-input-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="search" id="mp-search" placeholder="Cari aplikasi, mis. payroll, kasir, gereja, PDDIKTI..." value="${escapeHtml(mpState.search)}" oninput="onMpSearch(this.value)">
          </div>
          <select class="mp-select" onchange="onMpVendor(this.value)">
            <option value="all">Semua Vendor</option>
            ${Object.values(VENDORS).map(v => `<option value="${v.id}" ${mpState.vendor === v.id ? 'selected' : ''}>${escapeHtml(v.name)}</option>`).join('')}
          </select>
          <select class="mp-select" onchange="onMpSort(this.value)">
            <option value="featured" ${mpState.sort === 'featured' ? 'selected' : ''}>Urutkan: Unggulan</option>
            <option value="price-asc" ${mpState.sort === 'price-asc' ? 'selected' : ''}>Harga bulanan termurah</option>
            <option value="price-desc" ${mpState.sort === 'price-desc' ? 'selected' : ''}>Harga bulanan termahal</option>
            <option value="name" ${mpState.sort === 'name' ? 'selected' : ''}>Nama A–Z</option>
          </select>
        </div>
        <div class="mp-category-pills">
          ${CATEGORIES.map(c => `<button class="cat-pill ${mpState.category === c.id ? 'active' : ''}" onclick="onMpCategory('${c.id}')">${c.label}</button>`).join('')}
        </div>
      </div>
    </div>

    <section class="etalase-section" id="etalase-section">
      <div class="wrap">
        <div class="etalase-meta-bar">
          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
            <span class="etalase-count" id="etalase-count"></span>
          </div>
          <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
            <div class="page-size-picker">
              <label for="mp-pagesize" style="font-size:13px; color:var(--ink-muted); font-weight:600;">Per halaman:</label>
              <select id="mp-pagesize" class="mp-select" style="padding:6px 10px; font-size:13px; height:auto; min-width:90px;" onchange="onMpPageSize(this.value)">
                <option value="6" ${mpState.pageSize === 6 ? 'selected' : ''}>6 produk</option>
                <option value="9" ${mpState.pageSize === 9 ? 'selected' : ''}>9 produk</option>
                <option value="12" ${mpState.pageSize === 12 ? 'selected' : ''}>12 produk</option>
                <option value="all" ${mpState.pageSize === 'all' ? 'selected' : ''}>Semua</option>
              </select>
            </div>
            <a href="#pricelist" class="btn btn-outline btn-sm">Bandingkan semua harga →</a>
          </div>
        </div>
        <div class="product-grid" id="product-grid"></div>
        <div class="pagination-bar" id="pagination-bar"></div>
      </div>
    </section>

    <section style="padding:0 0 80px;">
      <div class="wrap">
        <div class="content-panel" style="display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:20px;">
          ${[
            ['1', 'Pilih Produk', 'Jelajahi etalase dan pelajari detail tiap aplikasi.'],
            ['2', 'Atur Paket', 'Tentukan jumlah lisensi, periode bayar, dan onboarding.'],
            ['3', 'Checkout', 'Isi data, pilih QRIS atau transfer, invoice terbit langsung.'],
            ['4', 'Aktivasi', 'Tim kami menghubungi Anda untuk onboarding & migrasi data.']
          ].map(s => `
            <div style="display:flex; gap:12px;">
              <div class="step-num-circle">${s[0]}</div>
              <div><strong>${s[1]}</strong><p style="margin:2px 0 0; font-size:13.5px; color:var(--ink-muted);">${s[2]}</p></div>
            </div>`).join('')}
        </div>
      </div>
    </section>`;

  renderProductGrid();
}

function filteredProducts() {
  const q = mpState.search.trim().toLowerCase();
  let list = PRODUCTS.filter(p => {
    if (mpState.category !== 'all' && p.category !== mpState.category) return false;
    if (mpState.vendor !== 'all' && p.vendor !== mpState.vendor) return false;
    if (!q) return true;
    const hay = [p.name, p.tagline, p.sector, p.desc, ...p.highlights, ...p.features.map(f => f.title + ' ' + f.desc)].join(' ').toLowerCase();
    return hay.includes(q);
  });
  if (mpState.sort === 'price-asc') list = [...list].sort((a, b) => a.monthly - b.monthly);
  if (mpState.sort === 'price-desc') list = [...list].sort((a, b) => b.monthly - a.monthly);
  if (mpState.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function productCardHTML(p) {
  const v = getVendor(p);
  const thumb = productThumb(p);
  const demoAction = renderDemoCardAction(p);
  return `
    <article class="mp-card">
      <div class="mp-card-thumb" onclick="location.hash='#produk/${p.id}'">
        ${thumb ? `<img src="${thumb}" alt="Tampilan ${escapeHtml(p.name)}" loading="lazy">` : ''}
        <div class="mp-card-badges">
          <span class="sector-pill">${escapeHtml(p.sector)}</span>
          ${p.free ? '<span class="free-badge-pill">GRATIS</span>' : ''}
          ${p.comingSoon ? '<span class="coming-soon-badge-pill">COMING SOON</span>' : ''}
        </div>
      </div>
      <div class="mp-card-body">
        <div class="mp-vendor-row">
          <span class="vendor-tag">${v.verified ? '<span class="verified-check">✔</span>' : ''} ${escapeHtml(v.name)}</span>
          <span class="rating-tag">★ ${p.rating.toFixed(1)}</span>
        </div>
        <div class="mp-card-title"><a href="#produk/${p.id}">${escapeHtml(p.name)}</a><span class="dd-dot" style="background:${p.color}; width:11px; height:11px;"></span></div>
        <div class="mp-card-sub">${escapeHtml(p.tagline)}</div>
        <p class="mp-card-desc">${escapeHtml(p.desc)}</p>
        <ul class="mp-card-highlights">${p.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
        <div class="mp-card-pricing">
          ${p.free ? `
            <div class="price-main-row"><span class="price-amount" style="color:var(--emerald-dark);">Rp 0</span><span class="price-unit">Gratis selamanya</span></div>
          ` : p.payPerUse ? `
            <div class="price-main-row"><span class="price-amount">${rupiah(p.monthly)}</span><span class="price-unit">${escapeHtml(p.unitLabel)}</span></div>
            <div class="price-onboarding-row"><span>Skema tagihan</span><strong class="mono">Pay-As-You-Go API</strong></div>
          ` : `
            <div class="price-main-row"><span class="price-amount">${rupiah(p.monthly)}</span><span class="price-unit">${escapeHtml(p.unitLabel)}</span></div>
            <div class="price-onboarding-row"><span>Onboarding & migrasi (sekali)</span><strong class="mono">${rupiah(p.onboarding)}</strong></div>
          `}
        </div>
        <div class="mp-card-actions">
          <a href="#produk/${p.id}" class="btn btn-outline btn-sm">Detail</a>
          ${p.comingSoon
            ? `<button class="btn btn-sm" style="background:#FEF3C7; color:#B45309; border:1px solid #F59E0B; font-weight:700;" onclick="openDemoModal('${escapeHtml(p.name)}')">🔔 Segera Hadir</button>`
            : p.free
              ? `<button class="btn btn-emerald btn-sm" onclick="buyNow('${p.id}')">Dapatkan Gratis</button>`
              : p.payPerUse
                ? `<button class="btn btn-primary btn-sm" onclick="openDemoModal('${escapeHtml(p.name)}')">Aktivasi API</button>`
                : `<button class="btn btn-primary btn-sm" onclick="addToCart('${p.id}')">+ Keranjang</button>`}
        </div>
        ${demoAction}
      </div>
    </article>`;
}

function renderProductGrid() {
  const grid = document.getElementById('product-grid');
  const count = document.getElementById('etalase-count');
  const paginationBar = document.getElementById('pagination-bar');
  if (!grid) return;

  const list = filteredProducts();
  const total = list.length;
  const isAll = mpState.pageSize === 'all';
  const size = isAll ? Math.max(1, total) : (parseInt(mpState.pageSize, 10) || 6);
  const totalPages = Math.max(1, Math.ceil(total / size));

  if (mpState.page > totalPages) mpState.page = totalPages;
  if (mpState.page < 1) mpState.page = 1;

  const startIndex = (mpState.page - 1) * size;
  const pagedList = isAll ? list : list.slice(startIndex, startIndex + size);
  const startNumber = total > 0 ? startIndex + 1 : 0;
  const endNumber = isAll ? total : Math.min(startIndex + size, total);

  if (count) {
    if (total === 0) {
      count.textContent = 'Tidak ada produk yang cocok';
    } else if (totalPages === 1) {
      count.textContent = `Menampilkan semua ${total} produk`;
    } else {
      count.textContent = `Menampilkan ${startNumber}–${endNumber} dari ${total} produk (Halaman ${mpState.page} dari ${totalPages})`;
    }
  }

  grid.innerHTML = pagedList.length ? pagedList.map(productCardHTML).join('') : `
    <div class="content-panel" style="grid-column:1/-1; text-align:center;">
      <h3>Produk tidak ditemukan</h3>
      <p style="color:var(--ink-muted);">Coba kata kunci lain atau <a href="#kontak" style="color:var(--primary); font-weight:700;">hubungi kami</a> untuk kebutuhan khusus.</p>
    </div>`;

  if (paginationBar) {
    if (totalPages <= 1 || isAll || total === 0) {
      paginationBar.innerHTML = '';
      paginationBar.style.display = 'none';
    } else {
      paginationBar.style.display = 'flex';
      paginationBar.innerHTML = renderPaginationControls(mpState.page, totalPages);
    }
  }
}

function renderPaginationControls(currentPage, totalPages) {
  const getPages = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, '...', totalPages];
    }
    if (currentPage >= totalPages - 3) {
      return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  };

  const pages = getPages();
  const prevDisabled = currentPage <= 1;
  const nextDisabled = currentPage >= totalPages;

  return `
    <button type="button" class="pagination-btn pagination-nav ${prevDisabled ? 'disabled' : ''}" 
            ${prevDisabled ? 'disabled' : ''} 
            onclick="setMpPage(${currentPage - 1})" 
            aria-label="Halaman Sebelumnya">
      ‹ Sebelumnya
    </button>
    <div class="pagination-numbers">
      ${pages.map(p => {
        if (p === '...') {
          return `<span class="pagination-ellipsis">…</span>`;
        }
        const isActive = p === currentPage;
        return `
          <button type="button" 
                  class="pagination-btn pagination-num ${isActive ? 'active' : ''}" 
                  onclick="setMpPage(${p})" 
                  ${isActive ? 'aria-current="page"' : ''}>
            ${p}
          </button>
        `;
      }).join('')}
    </div>
    <button type="button" class="pagination-btn pagination-nav ${nextDisabled ? 'disabled' : ''}" 
            ${nextDisabled ? 'disabled' : ''} 
            onclick="setMpPage(${currentPage + 1})" 
            aria-label="Halaman Selanjutnya">
      Selanjutnya ›
    </button>
  `;
}

window.setMpPage = function (page) {
  mpState.page = page;
  renderProductGrid();
  const section = document.getElementById('etalase-section');
  if (section) {
    const yOffset = -70;
    const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }
};

window.onMpPageSize = function (size) {
  mpState.pageSize = size === 'all' ? 'all' : parseInt(size, 10);
  mpState.page = 1;
  renderProductGrid();
};

window.onMpSearch = (v) => { mpState.search = v; mpState.page = 1; renderProductGrid(); };
window.onMpSort = (v) => { mpState.sort = v; mpState.page = 1; renderProductGrid(); };
window.onMpVendor = (v) => { mpState.vendor = v; mpState.page = 1; renderProductGrid(); };
window.onMpCategory = (c) => {
  mpState.category = c;
  mpState.page = 1;
  document.querySelectorAll('.cat-pill').forEach((el, i) => el.classList.toggle('active', CATEGORIES[i].id === c));
  renderProductGrid();
};

/* ==========================================
 * 2. DETAIL PRODUK
 * ========================================== */
function renderProductPage(container, id) {
  const p = getProduct(id);
  if (!p) {
    container.innerHTML = `<div class="wrap" style="padding:100px 0; text-align:center;"><h2>Produk tidak ditemukan</h2><a href="#home" class="btn btn-primary" style="margin-top:20px;">Kembali ke Etalase</a></div>`;
    return;
  }
  const v = getVendor(p);
  const demoUrl = getDemoUrl(p);
  const images = productImages(p);
  const pages = (productsContent[p.id] && productsContent[p.id].pages_text) || [];
  const heroImg = productThumb(p);
  const inCart = getCart().find(i => i.id === p.id);
  const qty = inCart ? inCart.qty : (p.defaultQty || 1);
  const months = inCart ? inCart.months : 1;
  const related = PRODUCTS.filter(x => x.id !== p.id && (x.category === p.category || x.vendor === p.vendor)).slice(0, 3);

  container.innerHTML = `
    <div class="pdp-breadcrumb"><div class="wrap"><a href="#home">Etalase</a> / ${escapeHtml(CATEGORIES.find(c => c.id === p.category).label)} / <strong style="color:var(--ink);">${escapeHtml(p.name)}</strong></div></div>
    <div class="wrap pdp-layout">
      <div class="pdp-main-col">
        <div class="pdp-header-card">
          <div class="pdp-top-meta">
            <span class="sector-pill" style="background:${p.color};">${escapeHtml(p.sector)}</span>
            ${p.comingSoon ? '<span class="coming-soon-badge-pill">COMING SOON</span>' : ''}
            <span class="vendor-tag">${v.verified ? '<span class="verified-check">✔</span>' : ''} <strong>${escapeHtml(v.name)}</strong></span>
            <span class="rating-tag">★ ${p.rating.toFixed(1)}</span>
          </div>
          <h1 style="font-size:clamp(28px,3.4vw,40px);">${escapeHtml(p.name)}</h1>
          <div style="font-size:17px; font-weight:700; color:var(--primary); margin:4px 0 10px;">${escapeHtml(p.tagline)}</div>
          <p style="color:var(--ink-muted); margin:0; font-size:15.5px;">${escapeHtml(p.desc)}</p>
          ${renderDemoDetailAction(p)}
          ${heroImg ? `
            <div class="pdp-main-preview" onclick="openImageModal('${heroImg}', '${escapeHtml(p.name)}')">
              <img src="${heroImg}" alt="Tampilan ${escapeHtml(p.name)}">
              <div class="pdp-zoom-hint">🔍 Klik untuk memperbesar</div>
            </div>` : ''}
        </div>

        ${p.id === 'qrgen' ? qrgenToolHTML() : p.id === 'pph21' ? pph21ToolHTML() : p.id === 'airocr' ? airocrQuickstartHTML() : isGatedDemo(p) ? renderGuidedTourHTML(p) : ''}

        <div class="content-panel">
          <h2>Masalah yang diselesaikan</h2>
          <div class="problem-solution-grid">
            <div class="ps-card problem"><h3>Kendala saat ini</h3><ul>${p.problems.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul></div>
            <div class="ps-card solution"><h3>Solusi ${escapeHtml(p.name)}</h3><ul>${p.solutions.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul></div>
          </div>
        </div>

        <div class="content-panel">
          <h2>Fitur utama</h2>
          <div class="features-grid">${p.features.map(f => `<div class="feature-card"><h4>${escapeHtml(f.title)}</h4><p>${escapeHtml(f.desc)}</p></div>`).join('')}</div>
        </div>

        ${images.length ? `
        <div class="content-panel">
          <h2>Galeri tampilan (${images.length})</h2>
          <div class="deck-gallery-grid">
            ${images.map((img, i) => {
              const title = ((pages[i] || '').split('\n').find(l => l.trim()) || `Tampilan ${i + 1}`).replace(/^[^\w]+/, '').trim().substring(0, 60);
              return `<div class="deck-card" onclick="openImageModal('${img}', '${escapeHtml(p.name)} — ${escapeHtml(title).replace(/'/g, '')}')">
                <div class="deck-img-wrap"><img src="${img}" alt="${escapeHtml(p.name)} ${i + 1}" loading="lazy"></div>
                <div class="deck-card-info"><h4>${escapeHtml(title)}</h4><span>Klik untuk perbesar</span></div>
              </div>`;
            }).join('')}
          </div>
        </div>` : ''}

        <div class="content-panel">
          <h2>Tentang vendor</h2>
          <div style="display:flex; gap:14px; align-items:center;">
            <div class="mark-logo-box">${escapeHtml(v.name.substring(0, 3).toUpperCase())}</div>
            <div>
              <strong>${escapeHtml(v.name)}</strong> ${v.official ? '<span class="free-mini-pill" style="background:var(--primary-soft); color:var(--primary);">OFFICIAL</span>' : ''}
              <div style="font-size:13.5px; color:var(--ink-muted);">${escapeHtml(v.company || '')} — ${escapeHtml(v.desc || '')}</div>
            </div>
          </div>
          <p style="font-size:13px; color:var(--ink-light); margin:14px 0 0;">Transaksi, invoice, dan dukungan pembayaran untuk semua vendor dikelola oleh ${CONFIG.companyName} sebagai operator marketplace.</p>
        </div>

        ${related.length ? `
        <div>
          <h2 style="font-size:22px; margin-bottom:16px;">Produk terkait</h2>
          <div class="product-grid">${related.map(productCardHTML).join('')}</div>
        </div>` : ''}
      </div>

      <aside class="pdp-buy-box">
        <span class="buy-box-badge" style="${p.comingSoon ? 'background:#FEF3C7; color:#B45309;' : ''}">${p.comingSoon ? '⏳ Coming Soon · Segera Hadir' : p.free ? '● Gratis' : '● Tersedia · Siap aktivasi'}</span>
        ${p.free ? `
          <div class="buy-box-price" style="color:var(--emerald-dark);">Rp 0</div>
          <div class="buy-box-unit">Gratis selamanya, tanpa instalasi</div>
          <button class="btn btn-emerald full-width" onclick="${p.id === 'pph21' ? `(document.getElementById('pph21-tool') ? document.getElementById('pph21-tool').scrollIntoView({behavior:'smooth'}) : (location.hash='#kalkulator-pph21'))` : `(document.getElementById('qrgen-tool') ? document.getElementById('qrgen-tool').scrollIntoView({behavior:'smooth'}) : (location.hash='#produk/qrgen'))`}">Coba Sekarang</button>
          <a href="${p.id === 'pph21' ? '#kalkulator-pph21' : '#produk/qrgen'}" class="btn btn-outline full-width" style="margin-top:10px; display:inline-block; text-align:center;">Buka Halaman Utuh ↗</a>
        ` : p.payPerUse ? `
          <div class="buy-box-price">${rupiah(p.monthly)}</div>
          <div class="buy-box-unit">${escapeHtml(p.unitLabel)} · Pay-As-You-Go API</div>
          <div style="margin:16px 0; padding:14px; background:var(--surface-dim); border-radius:10px; border:1px solid var(--line); font-size:13px; color:var(--ink-muted); line-height:1.55;">
            <strong style="color:var(--ink); display:block; margin-bottom:6px;">💡 Skema Billing Penggunaan API</strong>
            • <strong>${rupiah(p.monthly)}</strong> per pemanggilan API sukses<br>
            • <strong>Rp 0 (Gratis)</strong> jika foto ditolak karena buram (blur)<br>
            • Output JSON siap pakai untuk aplikasi tenant<br>
            • Dilengkapi <code>Idempotency-Key</code> (anti tagihan ganda)
          </div>
          <button class="btn btn-primary full-width" onclick="openDemoModal('${escapeHtml(p.name)}')">🔑 Dapatkan API Key & Integrasi →</button>
        ` : p.comingSoon ? `
          <div class="buy-box-price">${rupiah(p.monthly)}</div>
          <div class="buy-box-unit">${escapeHtml(p.unitLabel)} · Pay-As-You-Go API</div>
          <div style="margin:16px 0; padding:14px; background:var(--surface-dim); border-radius:10px; border:1px solid var(--line); font-size:13px; color:var(--ink-muted); line-height:1.55;">
            <strong style="color:var(--ink); display:block; margin-bottom:6px;">💡 Skema Billing Penggunaan API</strong>
            • <strong>${rupiah(p.monthly)}</strong> per pemanggilan API sukses<br>
            • <strong>Rp 0 (Gratis)</strong> jika foto ditolak karena buram<br>
            • Output JSON siap pakai untuk aplikasi tenant<br>
            • Dilengkapi <code>Idempotency-Key</code> (anti tagihan ganda)
          </div>
          <button class="btn btn-primary full-width" onclick="openDemoModal('${escapeHtml(p.name)}')">🔔 Daftar Early Access / Konsultasi API →</button>
        ` : `
          <div class="buy-box-price">${rupiah(p.monthly)}</div>
          <div class="buy-box-unit">${escapeHtml(p.unitLabel)} · termasuk cloud & maintenance</div>

          <div class="config-group">
            <label>Jumlah ${escapeHtml(p.unit)}</label>
            <div class="qty-stepper">
              <button type="button" onclick="pdpStep(-1)">−</button>
              <input type="number" id="pdp-qty" min="1" value="${qty}" oninput="pdpRecalc()">
              <button type="button" onclick="pdpStep(1)">+</button>
            </div>
          </div>
          <div class="config-group">
            <label>Periode bayar di muka</label>
            <select class="mp-select" style="width:100%;" id="pdp-months" onchange="pdpRecalc()">
              ${BILLING_PERIODS.map(b => `<option value="${b.months}" ${b.months === months ? 'selected' : ''}>${b.label}</option>`).join('')}
            </select>
          </div>
          <label class="onboarding-check-card">
            <input type="checkbox" id="pdp-onboarding" ${inCart ? (inCart.onboarding ? 'checked' : '') : 'checked'} onchange="pdpRecalc()">
            <div>
              <strong style="font-size:13.5px;">Onboarding & Migrasi Data</strong>
              <div style="font-size:12.5px; color:var(--ink-muted);">Sekali bayar · <span class="mono">${rupiah(p.onboarding)}</span><br>Setup akun, pelatihan, impor data awal.</div>
            </div>
          </label>
          <div class="buy-breakdown" id="pdp-breakdown"></div>
          <button class="btn btn-primary full-width" onclick="pdpAdd(true)">Beli Sekarang →</button>
          <button class="btn btn-outline full-width" style="margin-top:10px;" onclick="pdpAdd(false)">+ Tambah ke Keranjang</button>
          ${renderDemoBuyboxAction(p)}
        `}
        <button class="btn btn-xs" style="margin-top:12px; width:100%; background:none; color:var(--primary);" onclick="openDemoModal('${p.name}')">Atau jadwalkan demo dengan tim kami</button>
        <div class="buy-box-guarantees">
          <span>☁️ Cloud hosting & maintenance termasuk</span>
          <span>💳 QRIS atau transfer bank</span>
          <span>📞 Dukungan via WhatsApp ${CONFIG.phoneDisplay}</span>
        </div>
      </aside>
    </div>`;

  window._pdpProduct = p;
  if (!p.free && !p.comingSoon && !p.payPerUse) pdpRecalc();
  if (p.id === 'qrgen') initQrgenTool();
  if (p.id === 'pph21') runPphCalculation();
}

window.pdpStep = function (d) {
  const el = document.getElementById('pdp-qty');
  el.value = Math.max(1, (parseInt(el.value, 10) || 1) + d);
  pdpRecalc();
};

window.pdpRecalc = function () {
  const p = window._pdpProduct;
  if (!p || p.free) return;
  const qty = Math.max(1, parseInt(document.getElementById('pdp-qty').value, 10) || 1);
  const months = parseInt(document.getElementById('pdp-months').value, 10);
  const ob = document.getElementById('pdp-onboarding').checked;
  const t = lineTotals({ id: p.id, qty, months, onboarding: ob });
  document.getElementById('pdp-breakdown').innerHTML = `
    <div class="buy-breakdown-row"><span>Langganan ${qty} ${escapeHtml(p.unit)} × ${months} bln</span><span class="mono">${rupiah(t.subscription)}</span></div>
    <div class="buy-breakdown-row"><span>Onboarding & migrasi</span><span class="mono">${rupiah(t.onboarding)}</span></div>
    <div class="buy-breakdown-total"><span>Total</span><span class="mono">${rupiah(t.total)}</span></div>`;
};

window.pdpAdd = function (goCheckout) {
  const p = window._pdpProduct;
  const opts = {
    qty: document.getElementById('pdp-qty').value,
    months: document.getElementById('pdp-months').value,
    onboarding: document.getElementById('pdp-onboarding').checked
  };
  goCheckout ? buyNow(p.id, opts) : addToCart(p.id, opts);
};

/* QRGen live tool (gratis) — memakai layanan gambar QR publik */
function qrgenToolHTML() {
  return `
    <div class="content-panel" id="qrgen-tool">
      <h2>Coba QRGen sekarang</h2>
      <div class="field"><label>URL atau teks</label><input type="text" id="qrgen-input" placeholder="https://contoh.id" value="https://anugerahbaktiprima.id"></div>
      <div style="display:flex; gap:24px; align-items:center; margin-top:16px; flex-wrap:wrap;">
        <div style="background:#fff; border:1px solid var(--line); border-radius:12px; padding:12px;"><img id="qrgen-img" alt="QR Code" width="200" height="200"></div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <a id="qrgen-download" class="btn btn-emerald btn-sm" download="qrcode.png" target="_blank">Unduh PNG</a>
          <button class="btn btn-outline btn-sm" onclick="printQrgen()">Cetak QR</button>
        </div>
      </div>

      <!-- Cross-Promotion Callout Banner -->
      <div style="margin-top:28px; padding:18px 20px; background:linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%); border:1px solid #C7D2FE; border-radius:14px; display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
        <div style="max-width:540px;">
          <div style="font-size:12px; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:0.05em; margin-bottom:4px;">💡 Butuh Sistem Operasional & Kasir Lengkap?</div>
          <div style="font-size:14px; font-weight:700; color:var(--ink); margin-bottom:4px;">Tingkatkan Bisnis Toko & Retail Anda dengan DigiSale</div>
          <div style="font-size:12.5px; color:var(--ink-muted);">Aplikasi kasir POS yang tetap jalan saat internet mati, kelola piutang/kasbon pelanggan, konversi satuan, dan pantau banyak toko dari satu dashboard pusat.</div>
        </div>
        <div style="display:flex; gap:8px;">
          <a href="#produk/digisale" class="btn btn-primary btn-sm">Lihat DigiSale →</a>
          <a href="https://digisale.abpcloud.my.id/pos" target="_blank" rel="noopener" class="btn btn-emerald btn-sm">Coba Kasir (PWA) ↗</a>
        </div>
      </div>
    </div>`;
}

function qrgenUrl(text, size = 400) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&ecc=H&margin=10&data=${encodeURIComponent(text || ' ')}`;
}

function initQrgenTool() {
  const input = document.getElementById('qrgen-input');
  const update = () => {
    const url = qrgenUrl(input.value);
    document.getElementById('qrgen-img').src = url;
    document.getElementById('qrgen-download').href = url;
  };
  input.addEventListener('input', update);
  update();
}

window.printQrgen = function () {
  const src = document.getElementById('qrgen-img').src;
  const w = window.open('', '_blank');
  if (!w) return;
  w.document.write(`<html><body style="display:flex;justify-content:center;align-items:center;height:100vh;margin:0;"><img src="${src}" onload="window.print()"></body></html>`);
  w.document.close();
};

/* ==========================================
 * 3. DAFTAR HARGA
 * ========================================== */
function renderPricelistPage(container) {
  container.innerHTML = `
    <section class="mp-hero" style="padding:44px 0 56px;">
      <div class="wrap">
        <div class="mp-eyebrow">● Harga transparan</div>
        <h1 style="font-size:clamp(28px,3.6vw,40px);">Daftar Harga Semua Produk</h1>
        <p class="lede" style="margin:0;">Onboarding & migrasi data dibayar sekali di awal. Langganan cloud dibayar bulanan dan sudah termasuk maintenance.</p>
      </div>
    </section>
    <section style="padding:36px 0 80px;">
      <div class="wrap">
        <div class="pricelist-table-wrap">
          <table class="pricelist-table">
            <thead><tr><th>Produk</th><th>Vendor</th><th>Deskripsi</th><th>Onboarding & Migrasi (sekali)</th><th>Langganan Cloud /bulan</th><th>Satuan</th><th></th></tr></thead>
            <tbody>
              ${PRODUCTS.map(p => `
                <tr>
                  <td><div style="display:flex; align-items:center; gap:8px;"><span class="dd-dot" style="background:${p.color};"></span><a href="#produk/${p.id}"><strong>${escapeHtml(p.name)}</strong></a>${p.comingSoon ? '<span class="coming-soon-mini-pill">SOON</span>' : ''}</div></td>
                  <td style="font-size:13px; color:var(--ink-muted);">${escapeHtml(getVendor(p).name)}</td>
                  <td>${escapeHtml(p.tagline)}</td>
                  <td class="mono">${p.free || p.payPerUse ? '—' : rupiah(p.onboarding)}</td>
                  <td class="mono"><strong>${p.free ? 'GRATIS' : rupiah(p.monthly)}</strong></td>
                  <td style="font-size:13px;">${escapeHtml(p.unitLabel)}</td>
                  <td><div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
                    ${renderDemoPricelistAction(p)}
                    ${p.comingSoon
                      ? `<button class="btn btn-outline btn-xs" onclick="openDemoModal('${escapeHtml(p.name)}')">Segera Hadir</button>`
                      : p.free
                        ? `<a href="#produk/${p.id}" class="btn btn-emerald btn-xs">Coba</a>`
                        : p.payPerUse
                          ? `<button class="btn btn-primary btn-xs" onclick="openDemoModal('${escapeHtml(p.name)}')">Aktivasi API</button>`
                          : `<button class="btn btn-primary btn-xs" onclick="addToCart('${p.id}')">+ Keranjang</button>`}
                  </div></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <p style="font-size:13px; color:var(--ink-light); margin-top:14px;">Butuh penawaran untuk banyak cabang, instansi besar, atau paket bundling? <a href="#kontak" style="color:var(--primary); font-weight:700;">Hubungi kami</a>.</p>
      </div>
    </section>`;
}

/* ==========================================
 * KALKULATOR PPH 21 TER (PP 58/2023 & PMK 168/2023)
 * Free Tool / Lead Magnet untuk Rekan HRIS
 * ========================================== */
const TER_DATA = [
  // Kategori A (TK/0, TK/1, K/0)
  { cat: 'A', max: 5400000, rate: 0.000 },
  { cat: 'A', max: 5650000, rate: 0.0025 },
  { cat: 'A', max: 5950000, rate: 0.0050 },
  { cat: 'A', max: 6300000, rate: 0.0075 },
  { cat: 'A', max: 6750000, rate: 0.0100 },
  { cat: 'A', max: 7500000, rate: 0.0125 },
  { cat: 'A', max: 8550000, rate: 0.0150 },
  { cat: 'A', max: 9650000, rate: 0.0175 },
  { cat: 'A', max: 10050000, rate: 0.0200 },
  { cat: 'A', max: 10350000, rate: 0.0225 },
  { cat: 'A', max: 10700000, rate: 0.0250 },
  { cat: 'A', max: 12500000, rate: 0.0300 },
  { cat: 'A', max: 13750000, rate: 0.0400 },
  { cat: 'A', max: 15100000, rate: 0.0500 },
  { cat: 'A', max: 16900000, rate: 0.0600 },
  { cat: 'A', max: 19750000, rate: 0.0700 },
  { cat: 'A', max: 24150000, rate: 0.0800 },
  { cat: 'A', max: 26450000, rate: 0.0900 },
  { cat: 'A', max: 28000000, rate: 0.1000 },
  { cat: 'A', max: Infinity, rate: 0.1200 },

  // Kategori B (TK/2, TK/3, K/1, K/2)
  { cat: 'B', max: 6200000, rate: 0.000 },
  { cat: 'B', max: 6500000, rate: 0.0025 },
  { cat: 'B', max: 6850000, rate: 0.0050 },
  { cat: 'B', max: 7300000, rate: 0.0075 },
  { cat: 'B', max: 9200000, rate: 0.0150 },
  { cat: 'B', max: 10750000, rate: 0.0250 },
  { cat: 'B', max: 12500000, rate: 0.0300 },
  { cat: 'B', max: 14150000, rate: 0.0400 },
  { cat: 'B', max: 16150000, rate: 0.0500 },
  { cat: 'B', max: 18050000, rate: 0.0600 },
  { cat: 'B', max: 20300000, rate: 0.0700 },
  { cat: 'B', max: 22800000, rate: 0.0800 },
  { cat: 'B', max: 26100000, rate: 0.0900 },
  { cat: 'B', max: Infinity, rate: 0.1200 },

  // Kategori C (K/3)
  { cat: 'C', max: 6600000, rate: 0.000 },
  { cat: 'C', max: 6950000, rate: 0.0025 },
  { cat: 'C', max: 7350000, rate: 0.0050 },
  { cat: 'C', max: 7800000, rate: 0.0075 },
  { cat: 'C', max: 8850000, rate: 0.0150 },
  { cat: 'C', max: 9900000, rate: 0.0225 },
  { cat: 'C', max: 10700000, rate: 0.0250 },
  { cat: 'C', max: 12500000, rate: 0.0300 },
  { cat: 'C', max: 14150000, rate: 0.0400 },
  { cat: 'C', max: 16150000, rate: 0.0500 },
  { cat: 'C', max: Infinity, rate: 0.1000 },
];

function getTerCategory(ptkp) {
  if (['TK/0', 'TK/1', 'K/0'].includes(ptkp)) return 'A';
  if (['TK/2', 'TK/3', 'K/1', 'K/2'].includes(ptkp)) return 'B';
  if (ptkp === 'K/3') return 'C';
  return 'A';
}

function calculatePph21Ter(bruto, ptkp) {
  const cat = getTerCategory(ptkp);
  const rows = TER_DATA.filter(r => r.cat === cat);
  const row = rows.find(r => bruto <= r.max) || rows[rows.length - 1];
  const rate = row ? row.rate : 0;
  const pph21 = Math.round(bruto * rate);
  return { category: cat, rate, pph21, takeHomePay: bruto - pph21 };
}

function pph21ToolHTML() {
  return `
    <div class="content-panel" id="pph21-tool" style="padding:32px 36px; border-radius:18px;">
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:28px;">
        <!-- Input Form -->
        <div>
          <h3 style="margin-top:0; font-size:18px;">Input Data Gaji &amp; PTKP</h3>
          <div class="field" style="margin-top:16px;">
            <label for="pph-gaji">Penghasilan Bruto Sebulan (Gaji Pokok + Tunjangan)</label>
            <input type="number" id="pph-gaji" value="10000000" min="0" step="500000" oninput="runPphCalculation()" style="font-size:16px; font-weight:700;">
            <small style="color:var(--ink-muted); display:block; margin-top:4px;">Termasuk lembur dan tunjangan tetap yang kena pajak.</small>
          </div>

          <div class="field" style="margin-top:16px;">
            <label for="pph-ptkp">Status PTKP (Penghasilan Tidak Kena Pajak)</label>
            <select id="pph-ptkp" onchange="runPphCalculation()" style="font-size:15px; font-weight:600;">
              <optgroup label="Kategori TER A">
                <option value="TK/0" selected>TK/0 — Tidak Kawin (0 Tanggungan) [TER A]</option>
                <option value="TK/1">TK/1 — Tidak Kawin (1 Tanggungan) [TER A]</option>
                <option value="K/0">K/0 — Kawin (0 Tanggungan) [TER A]</option>
              </optgroup>
              <optgroup label="Kategori TER B">
                <option value="TK/2">TK/2 — Tidak Kawin (2 Tanggungan) [TER B]</option>
                <option value="TK/3">TK/3 — Tidak Kawin (3 Tanggungan) [TER B]</option>
                <option value="K/1">K/1 — Kawin (1 Tanggungan) [TER B]</option>
                <option value="K/2">K/2 — Kawin (2 Tanggungan) [TER B]</option>
              </optgroup>
              <optgroup label="Kategori TER C">
                <option value="K/3">K/3 — Kawin (3 Tanggungan) [TER C]</option>
              </optgroup>
            </select>
          </div>

          <div style="margin-top:20px; font-size:13px; color:var(--ink-muted); line-height:1.5;">
            <strong>Dasar Regulasi:</strong> Tarif Efektif Rata-rata (TER) berlaku untuk masa pajak Januari s.d. November. Pada masa pajak Desember, perhitungan tahunan menggunakan tarif Pasal 17 ayat (1) huruf a UU HPP.
          </div>
        </div>

        <!-- Result Box -->
        <div>
          <h3 style="margin-top:0; font-size:18px;">Hasil Perhitungan Pajak</h3>
          <div id="pph-result-box" style="background:var(--surface-dim); border:1px solid var(--line); border-radius:14px; padding:22px; margin-top:16px;">
            <!-- Dynamically populated -->
          </div>
        </div>
      </div>

      <!-- Product Callout: Rekan HRIS -->
      <div style="margin-top:36px; padding:24px; background:linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%); border:1px solid #93C5FD; border-radius:16px; display:flex; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap;">
        <div style="max-width:580px;">
          <span class="sector-pill" style="background:#2E8BC9; font-size:11px; padding:3px 10px;">SOLUSI PAYROLL OTOMATIS</span>
          <h4 style="margin:8px 0 6px; font-size:18px; color:#1E3A8A;">Hitung Gaji, PPh 21 TER &amp; BPJS Seluruh Karyawan Otomatis</h4>
          <p style="margin:0; font-size:13.5px; color:#1E40AF; line-height:1.5;">
            Jangan hitung PPh 21 dan potongan lembur satu per satu di Excel. Gunakan <strong>Rekan HRIS &amp; Payroll</strong>: kalkulasi pajak otomatis, slip gaji digital via HP, dan absensi GPS geofencing.
          </p>
        </div>
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <a href="#produk/rekan" class="btn btn-primary btn-sm">Lihat Fitur Rekan →</a>
          <a href="https://rekan.abpcloud.my.id" target="_blank" rel="noopener" class="btn btn-emerald btn-sm">🚀 Coba Live Demo Rekan ↗</a>
        </div>
      </div>
    </div>
  `;
}

function renderPph21CalculatorPage(container) {
  container.innerHTML = `
    <section class="mp-hero" style="padding:44px 0 36px;">
      <div class="wrap">
        <div class="mp-eyebrow">● Free Online Business Tool</div>
        <h1 style="font-size:clamp(28px,3.6vw,42px);">Kalkulator PPh 21 TER Bulanan</h1>
        <p class="lede" style="margin:0; max-width:760px;">Hitung otomatis potongan pajak penghasilan karyawan sebulan sesuai regulasi <strong>PP No. 58 Tahun 2023</strong> &amp; <strong>PMK 168/2023</strong> (Kategori TER A, B, C).</p>
      </div>
    </section>

    <section style="padding:24px 0 80px;">
      <div class="wrap" style="max-width:960px;">
        ${pph21ToolHTML()}
      </div>
    </section>
  `;

  runPphCalculation();
}

window.runPphCalculation = function () {
  const gajiEl = document.getElementById('pph-gaji');
  const ptkpEl = document.getElementById('pph-ptkp');
  const resEl = document.getElementById('pph-result-box');
  if (!gajiEl || !ptkpEl || !resEl) return;

  const bruto = Math.max(0, parseFloat(gajiEl.value) || 0);
  const ptkp = ptkpEl.value;
  const res = calculatePph21Ter(bruto, ptkp);

  resEl.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; padding-bottom:12px; border-bottom:1px dashed var(--line);">
      <span style="font-size:13.5px; color:var(--ink-muted);">Kategori TER</span>
      <span style="font-size:14px; font-weight:800; background:#2E8BC9; color:#fff; padding:3px 10px; border-radius:99px;">Kategori ${res.category}</span>
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <span style="font-size:13.5px; color:var(--ink-muted);">Tarif Efektif (TER)</span>
      <strong style="font-size:15px; color:var(--ink);">${(res.rate * 100).toFixed(2)}%</strong>
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <span style="font-size:13.5px; color:var(--ink-muted);">Penghasilan Bruto</span>
      <strong class="mono" style="font-size:15px;">${rupiah(bruto)}</strong>
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; padding:12px 14px; background:#FEF2F2; border:1px solid #FECACA; border-radius:10px;">
      <span style="font-size:14px; font-weight:700; color:#991B1B;">Potongan PPh 21 (Bulan ini)</span>
      <strong class="mono" style="font-size:17px; color:#DC2626;">${rupiah(res.pph21)}</strong>
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; background:#ECFDF5; border:1px solid #A7F3D0; border-radius:10px;">
      <div>
        <span style="font-size:13.5px; font-weight:800; color:#065F46; display:block;">Estimasi Bersih (Take Home)</span>
        <small style="color:#047857; font-size:11px;">Sebelum potongan BPJS / pinjaman</small>
      </div>
      <strong class="mono" style="font-size:18px; color:#059669;">${rupiah(res.takeHomePay)}</strong>
    </div>
  `;
};

/* ==========================================
 * AIROCR DEVELOPER DOCS & QUICKSTART
 * ========================================== */
function airocrQuickstartHTML() {
  return `
    <div class="content-panel" style="padding:28px 32px; border-radius:18px; border:1px solid #93C5FD; background:linear-gradient(180deg, #F0F9FF 0%, #E0F2FE 100%);">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:16px;">
        <div style="max-width:620px;">
          <span class="sector-pill" style="background:#0284C7; font-size:11px; padding:3px 10px;">DEVELOPER QUICKSTART</span>
          <h3 style="margin:10px 0 6px; font-size:20px; color:#0369A1;">Coba Integrasi REST API AirOCR Langsung</h3>
          <p style="margin:0; font-size:14px; color:#0C4A6E; line-height:1.55;">
            Kirimkan foto label kargo udara (AWB/HAWB) via <code>multipart/form-data</code> ke endpoint sinkron. Sistem mengembalikan JSON terstruktur dengan validasi Checksum Modulo-7 dan skor confidence dalam <strong>&le; 1 detik</strong>.
          </p>
        </div>
        <div>
          <a href="#docs/airocr" class="btn btn-primary btn-sm" style="background:#0284C7; border-color:#0284C7;">📘 Buka Dokumentasi API Lengkap →</a>
        </div>
      </div>

      <!-- Quick cURL Block -->
      <div class="docs-code-box" style="margin-top:20px;">
        <div class="docs-code-header">
          <span style="font-size:12px; font-weight:700; color:#38BDF8; font-family:'JetBrains Mono', monospace;">POST /v1/scans — Contoh cURL</span>
          <button class="docs-copy-btn" onclick="copyDocsCode('quickstart-curl')">📋 Salin cURL</button>
        </div>
        <pre class="docs-code-pre" id="quickstart-curl">curl -X POST https://api.airocr.abpcloud.my.id/v1/scans \\
  -H "X-API-Key: airocr_live_xxxxxxxxxxxxxxxx" \\
  -H "Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000" \\
  -F "image=@label_cargo.jpg;type=image/jpeg" \\
  -F "barcode_hints=[\"20512345675\"]"</pre>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px; margin-top:16px;">
        <div style="background:rgba(255,255,255,0.85); padding:12px 14px; border-radius:10px; border:1px solid #BAE6FD;">
          <strong style="display:block; font-size:13px; color:#0369A1;">⚡ Pay-As-You-Go Rp 750</strong>
          <span style="font-size:12px; color:#0284C7;">Hanya bayar per pemanggilan API sukses.</span>
        </div>
        <div style="background:rgba(255,255,255,0.85); padding:12px 14px; border-radius:10px; border:1px solid #BAE6FD;">
          <strong style="display:block; font-size:13px; color:#0369A1;">🛡️ Rp 0 Bila Foto Buram</strong>
          <span style="font-size:12px; color:#0284C7;">Laplacian blur detection otomatis membebaskan biaya.</span>
        </div>
        <div style="background:rgba(255,255,255,0.85); padding:12px 14px; border-radius:10px; border:1px solid #BAE6FD;">
          <strong style="display:block; font-size:13px; color:#0369A1;">🔒 Anti Tagihan Ganda</strong>
          <span style="font-size:12px; color:#0284C7;">Dilengkapi header <code>Idempotency-Key</code>.</span>
        </div>
      </div>
    </div>
  `;
}

window.copyDocsCode = function (id) {
  const el = document.getElementById(id);
  if (!el) return;
  const text = el.innerText || el.textContent;
  navigator.clipboard.writeText(text).then(() => {
    showToast('Cuplikan kode berhasil disalin ke clipboard!');
  }).catch(() => {
    showToast('Gagal menyalin kode.');
  });
};

window.switchDocsTab = function (group, lang) {
  document.querySelectorAll(`[data-tab-group="${group}"]`).forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  document.querySelectorAll(`[data-code-group="${group}"]`).forEach(pre => {
    pre.style.display = pre.dataset.lang === lang ? 'block' : 'none';
  });
};

function renderAirOcrDocsPage(container) {
  container.innerHTML = `
    <div class="pdp-breadcrumb">
      <div class="wrap">
        <a href="#home">Etalase</a> / <a href="#produk/airocr">AirOCR</a> / <strong style="color:var(--ink);">Dokumentasi API</strong>
      </div>
    </div>

    <!-- Docs Hero -->
    <section class="docs-hero">
      <div class="wrap">
        <div class="mp-eyebrow">● REST API Reference v1.1</div>
        <h1 style="font-size:clamp(28px,3.8vw,42px); margin:10px 0 14px;">Dokumentasi API AirOCR</h1>
        <p class="lede">
          Spesifikasi REST API untuk ekstraksi data label kargo udara (Air Waybill, House AWB &amp; handling labels) menjadi data JSON terstruktur siap integrasi ke WMS, X-Ray Screening System, dan sistem terminal kargo.
        </p>
        <div style="display:flex; gap:12px; margin-top:22px; flex-wrap:wrap; align-items:center;">
          <span style="background:rgba(56,189,248,0.15); color:#38bdf8; border:1px solid rgba(56,189,248,0.3); padding:5px 14px; border-radius:99px; font-size:13px; font-weight:700; font-family:'JetBrains Mono', monospace;">Base URL: https://api.airocr.abpcloud.my.id</span>
          <span style="background:rgba(16,185,129,0.15); color:#34d399; border:1px solid rgba(16,185,129,0.3); padding:5px 14px; border-radius:99px; font-size:13px; font-weight:700;">Billing: Rp 750 / Call Sukses</span>
          <button class="btn btn-primary btn-sm" onclick="openDemoModal('AirOCR')">🔑 Ajukan API Key Production →</button>
        </div>
      </div>
    </section>

    <!-- Docs Content Layout -->
    <div class="wrap docs-layout">
      <!-- Sidebar Navigation -->
      <aside class="docs-sidebar">
        <div class="docs-sidebar-title">Daftar Isi Dokumentasi</div>
        <ul class="docs-nav-list">
          <li><a href="#docs-overview" class="docs-nav-link" onclick="event.preventDefault(); document.getElementById('docs-overview').scrollIntoView({behavior:'smooth'});">📌 Ringkasan &amp; Base URL</a></li>
          <li><a href="#docs-auth" class="docs-nav-link" onclick="event.preventDefault(); document.getElementById('docs-auth').scrollIntoView({behavior:'smooth'});">🔐 Otentikasi API Key</a></li>
          <li><a href="#docs-idempotency" class="docs-nav-link" onclick="event.preventDefault(); document.getElementById('docs-idempotency').scrollIntoView({behavior:'smooth'});">🛡️ Proteksi Idempotency</a></li>
          <li>
            <a href="#docs-endpoint-scans" class="docs-nav-link" onclick="event.preventDefault(); document.getElementById('docs-endpoint-scans').scrollIntoView({behavior:'smooth'});">
              <span class="docs-nav-badge post">POST</span> <span>/v1/scans</span>
            </a>
          </li>
          <li>
            <a href="#docs-endpoint-get" class="docs-nav-link" onclick="event.preventDefault(); document.getElementById('docs-endpoint-get').scrollIntoView({behavior:'smooth'});">
              <span class="docs-nav-badge get">GET</span> <span>/v1/scans/:id</span>
            </a>
          </li>
          <li>
            <a href="#docs-endpoint-correction" class="docs-nav-link" onclick="event.preventDefault(); document.getElementById('docs-endpoint-correction').scrollIntoView({behavior:'smooth'});">
              <span class="docs-nav-badge patch">PATCH</span> <span>/v1/scans/:id/correction</span>
            </a>
          </li>
          <li><a href="#docs-billing-rules" class="docs-nav-link" onclick="event.preventDefault(); document.getElementById('docs-billing-rules').scrollIntoView({behavior:'smooth'});">💰 Billing &amp; Status Buram</a></li>
          <li><a href="#docs-webhooks" class="docs-nav-link" onclick="event.preventDefault(); document.getElementById('docs-webhooks').scrollIntoView({behavior:'smooth'});">🔔 Webhook &amp; Signature HMAC</a></li>
        </ul>
        <div style="margin-top:20px; padding-top:16px; border-top:1px solid var(--line);">
          <button class="btn btn-outline btn-xs full-width" onclick="openDemoModal('AirOCR')">Bantuan &amp; Konsultasi API</button>
        </div>
      </aside>

      <!-- Main Docs Sections -->
      <main class="docs-main">
        <!-- Section 1: Overview -->
        <section class="docs-section" id="docs-overview">
          <h2>📌 Ringkasan Layanan &amp; Base URL</h2>
          <p>
            AirOCR menyediakan RESTful API berlatensi rendah (target p95 &le; 1 detik) untuk mendeteksi, membaca, dan memvalidasi nomor AWB kargo udara, HAWB, koli, bandara asal/tujuan (IATA), dan kode handling secara otomatis dari foto label.
          </p>
          <div style="background:var(--surface-dim); border:1px solid var(--line); border-radius:10px; padding:14px 18px; margin-top:14px; font-family:'JetBrains Mono', monospace; font-size:13.5px;">
            <strong style="color:var(--ink-muted); display:block; font-size:11px; margin-bottom:4px; text-transform:uppercase;">Production Base URL</strong>
            <span style="color:var(--primary); font-weight:700;">https://api.airocr.abpcloud.my.id</span>
          </div>
        </section>

        <!-- Section 2: Auth -->
        <section class="docs-section" id="docs-auth">
          <h2>🔐 Otentikasi</h2>
          <p>
            Setiap permintaan API ke AirOCR wajib menyertakan API Key tenant pada HTTP Header <code>X-API-Key</code>.
          </p>
          <div class="docs-code-box">
            <div class="docs-code-header">
              <span style="font-size:12px; color:#94A3B8; font-family:'JetBrains Mono', monospace;">HTTP Header</span>
              <button class="docs-copy-btn" onclick="copyDocsCode('auth-header')">📋 Salin Header</button>
            </div>
            <pre class="docs-code-pre" id="auth-header">X-API-Key: airocr_live_xxxxxxxxxxxxxxxxxxxxxxxx</pre>
          </div>
          <p style="font-size:13.5px; color:var(--ink-muted); margin-bottom:0;">
            ⚠️ Simpan API Key Anda secara aman pada server backend Anda. Jangan pernah menyematkan Secret API Key pada aplikasi frontend publik (browser).
          </p>
        </section>

        <!-- Section 3: Idempotency -->
        <section class="docs-section" id="docs-idempotency">
          <h2>🛡️ Proteksi Idempotency (Anti Tagihan Ganda)</h2>
          <p>
            Koneksi internet di area kargo bandara sering kali mengalami timeout atau fluktuasi sinyal. AirOCR mendukung header <code>Idempotency-Key</code> berbasis UUID v4.
          </p>
          <div class="docs-code-box">
            <div class="docs-code-header">
              <span style="font-size:12px; color:#94A3B8; font-family:'JetBrains Mono', monospace;">HTTP Header Idempotency</span>
              <button class="docs-copy-btn" onclick="copyDocsCode('idempotency-header')">📋 Salin</button>
            </div>
            <pre class="docs-code-pre" id="idempotency-header">Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000</pre>
          </div>
          <p style="font-size:13.5px; color:var(--ink-muted);">
            Jika request pertama mengalami kendala jaringan dan Anda mengirim ulang (*retry*) dengan <code>Idempotency-Key</code> yang sama, AirOCR langsung mengembalikan respon yang telah diproses sebelumnya <strong>tanpa melakukan penagihan ganda (0 duplicate charge)</strong>.
          </p>
        </section>

        <!-- Section 4: POST /v1/scans -->
        <section class="docs-section" id="docs-endpoint-scans">
          <h2><span class="docs-method-badge post">POST</span> <code>/v1/scans</code> — Pindai &amp; Ekstraksi Label</h2>
          <p>
            Endpoint utama untuk mengunggah foto label kargo dan menerima data ekstraksi JSON secara sinkron.
          </p>

          <h3 style="font-size:16px; margin-top:22px;">Header Permintaan (Request Headers)</h3>
          <table class="docs-param-table">
            <thead>
              <tr><th>Header</th><th>Tipe</th><th>Keterangan</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="docs-param-name">X-API-Key</span> <span class="docs-required-badge">Wajib</span></td>
                <td><span class="docs-param-type">string</span></td>
                <td>API Key organisasi tenant Anda.</td>
              </tr>
              <tr>
                <td><span class="docs-param-name">Idempotency-Key</span> <span class="docs-required-badge">Wajib</span></td>
                <td><span class="docs-param-type">string (UUID)</span></td>
                <td>Kunci unik per pemindaian untuk proteksi duplikasi request.</td>
              </tr>
              <tr>
                <td><span class="docs-param-name">Content-Type</span> <span class="docs-required-badge">Wajib</span></td>
                <td><span class="docs-param-type">string</span></td>
                <td>Wajib menggunakan <code>multipart/form-data</code>.</td>
              </tr>
            </tbody>
          </table>

          <h3 style="font-size:16px; margin-top:22px;">Parameter Body (multipart/form-data)</h3>
          <table class="docs-param-table">
            <thead>
              <tr><th>Field</th><th>Tipe</th><th>Keterangan</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="docs-param-name">image</span> <span class="docs-required-badge">Wajib</span></td>
                <td><span class="docs-param-type">File binary</span></td>
                <td>Berkas foto label kargo. Format yang didukung: JPG, PNG, WEBP (Maks 10MB).</td>
              </tr>
              <tr>
                <td><span class="docs-param-name">barcode_hints</span> <span class="docs-optional-badge">Opsional</span></td>
                <td><span class="docs-param-type">JSON Array of String</span></td>
                <td>Hasil pembacaan hardware barcode scanner fisik (misal: <code>["20512345675"]</code>) untuk mempercepat rekonsiliasi data.</td>
              </tr>
            </tbody>
          </table>

          <h3 style="font-size:16px; margin-top:24px;">Contoh Kode Permintaan (Code Samples)</h3>
          <div class="docs-code-box">
            <div class="docs-code-header">
              <div class="docs-code-tabs">
                <button type="button" class="docs-code-tab active" data-tab-group="scan-req" data-lang="curl" onclick="switchDocsTab('scan-req','curl')">cURL</button>
                <button type="button" class="docs-code-tab" data-tab-group="scan-req" data-lang="js" onclick="switchDocsTab('scan-req','js')">Node.js (JavaScript)</button>
                <button type="button" class="docs-code-tab" data-tab-group="scan-req" data-lang="python" onclick="switchDocsTab('scan-req','python')">Python</button>
              </div>
              <button class="docs-copy-btn" onclick="copyDocsCode('code-scan-req')">📋 Salin Kode</button>
            </div>
            <!-- cURL -->
            <pre class="docs-code-pre" id="code-scan-req" data-code-group="scan-req" data-lang="curl">curl -X POST https://api.airocr.abpcloud.my.id/v1/scans \\
  -H "X-API-Key: airocr_live_xxxxxxxxxxxxxxxx" \\
  -H "Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000" \\
  -F "image=@label_cargo.jpg;type=image/jpeg" \\
  -F "barcode_hints=[\"20512345675\"]"</pre>
            <!-- JS -->
            <pre class="docs-code-pre" data-code-group="scan-req" data-lang="js" style="display:none;">const fs = require('fs');
const FormData = require('form-data');
const axios = require('axios');

async function scanCargoLabel() {
  const form = new FormData();
  form.append('image', fs.createReadStream('label_cargo.jpg'));
  form.append('barcode_hints', JSON.stringify(['20512345675']));

  const response = await axios.post('https://api.airocr.abpcloud.my.id/v1/scans', form, {
    headers: {
      ...form.getHeaders(),
      'X-API-Key': 'airocr_live_xxxxxxxxxxxxxxxx',
      'Idempotency-Key': '550e8400-e29b-41d4-a716-446655440000'
    }
  });

  console.log('Hasil Scan:', response.data);
}

scanCargoLabel();</pre>
            <!-- Python -->
            <pre class="docs-code-pre" data-code-group="scan-req" data-lang="python" style="display:none;">import requests
import uuid

url = "https://api.airocr.abpcloud.my.id/v1/scans"
headers = {
    "X-API-Key": "airocr_live_xxxxxxxxxxxxxxxx",
    "Idempotency-Key": str(uuid.uuid4())
}

files = {
    "image": ("label_cargo.jpg", open("label_cargo.jpg", "rb"), "image/jpeg")
}
data = {
    "barcode_hints": '["20512345675"]'
}

response = requests.post(url, headers=headers, files=files, data=data)
print(response.status_code)
print(response.json())</pre>
          </div>

          <h3 style="font-size:16px; margin-top:24px;">Contoh Respon Berhasil (HTTP 200 OK)</h3>
          <div class="docs-code-box">
            <div class="docs-code-header">
              <span style="font-size:12px; color:#34D399; font-weight:700; font-family:'JetBrains Mono', monospace;">Status: 200 OK — JSON Response</span>
              <button class="docs-copy-btn" onclick="copyDocsCode('code-scan-res')">📋 Salin JSON</button>
            </div>
            <pre class="docs-code-pre" id="code-scan-res">{
  "id": "scan_8f9c1e2b-4d3a-4f5e-9a1b-3c4d5e6f7a8b",
  "status": "ok",
  "billable": true,
  "price": 750,
  "currency": "IDR",
  "latency_ms": 685,
  "created_at": "2026-11-16T12:00:00.000Z",
  "data": {
    "awb": {
      "raw": "205-12345675",
      "airline_prefix": "205",
      "airline_name": "All Nippon Airways (ANA)",
      "serial": "1234567",
      "check_digit": "5",
      "is_valid_checksum": true,
      "confidence": 0.99
    },
    "hawb": {
      "raw": "HHAJ8829104",
      "confidence": 0.96
    },
    "pieces": {
      "piece_seq": 1,
      "total": 15,
      "confidence": 0.94
    },
    "weight_kg": 245.5,
    "origin": {
      "raw": "NRT",
      "iata": "NRT"
    },
    "destination": {
      "raw": "JKT",
      "iata": "CGK"
    },
    "handling_codes": ["SPX", "VAL"],
    "barcodes_detected": [
      { "format": "CODE_128", "value": "2051234567500001" },
      { "format": "CODE_128", "value": "HHAJ8829104+S0015+" }
    ],
    "image_url": "https://storage.abpcloud.my.id/labels/signed-view-url.jpg?expires=300"
  }
}</pre>
          </div>
        </section>

        <!-- Section 5: GET /v1/scans/:id -->
        <section class="docs-section" id="docs-endpoint-get">
          <h2><span class="docs-method-badge get">GET</span> <code>/v1/scans/:id</code> — Ambil Detail Hasil Scan</h2>
          <p>Mengambil data riwayat hasil scan beserta presigned URL gambar terbaru.</p>
          <div class="docs-code-box">
            <div class="docs-code-header">
              <span style="font-size:12px; color:#94A3B8; font-family:'JetBrains Mono', monospace;">cURL</span>
              <button class="docs-copy-btn" onclick="copyDocsCode('code-get-scan')">📋 Salin</button>
            </div>
            <pre class="docs-code-pre" id="code-get-scan">curl -X GET https://api.airocr.abpcloud.my.id/v1/scans/scan_8f9c1e2b-4d3a-4f5e-9a1b-3c4d5e6f7a8b \\
  -H "X-API-Key: airocr_live_xxxxxxxxxxxxxxxx"</pre>
          </div>
        </section>

        <!-- Section 6: PATCH /v1/scans/:id/correction -->
        <section class="docs-section" id="docs-endpoint-correction">
          <h2><span class="docs-method-badge patch">PATCH</span> <code>/v1/scans/:id/correction</code> — Koreksi Manual Petugas</h2>
          <p>
            Digunakan saat petugas AvSec atau checker di terminal kargo melakukan koreksi manual terhadap field yang memiliki confidence rendah. Data koreksi ini otomatis dicatat ke tabel <code>scan_corrections</code> sebagai ground truth.
          </p>
          <div class="docs-code-box">
            <div class="docs-code-header">
              <span style="font-size:12px; color:#94A3B8; font-family:'JetBrains Mono', monospace;">Payload Koreksi JSON</span>
              <button class="docs-copy-btn" onclick="copyDocsCode('code-correction-req')">📋 Salin</button>
            </div>
            <pre class="docs-code-pre" id="code-correction-req">curl -X PATCH https://api.airocr.abpcloud.my.id/v1/scans/scan_8f9c1e2b-4d3a-4f5e-9a1b-3c4d5e6f7a8b/correction \\
  -H "X-API-Key: airocr_live_xxxxxxxxxxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "corrections": {
      "awb": "205-12345675",
      "pieces_total": 15
    },
    "officer_notes": "Barcode tertutup staples, AWB dikoreksi dari teks cetak thermal."
  }'</pre>
          </div>
        </section>

        <!-- Section 7: Billing & Blur Policy -->
        <section class="docs-section" id="docs-billing-rules">
          <h2>💰 Aturan Billing &amp; Penanganan Foto Buram (Non-Billable)</h2>
          <p>
            AirOCR menganut prinsip <strong>Fair Billing</strong>. Klien hanya membayar pemanggilan API yang menghasilkan data valid.
          </p>
          <table class="docs-param-table">
            <thead>
              <tr><th>Kondisi Hasil Scan</th><th>Status HTTP</th><th>Flag Billable</th><th>Tarif Billing</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Sukses Lengkap (Status: ok)</strong></td>
                <td><code style="color:#10B981;">200 OK</code></td>
                <td><code>billable: true</code></td>
                <td><strong>Rp 750</strong></td>
              </tr>
              <tr>
                <td><strong>Hasil Parsial (Status: needs_review)</strong></td>
                <td><code style="color:#10B981;">200 OK</code></td>
                <td><code>billable: true</code></td>
                <td><strong>Rp 750</strong></td>
              </tr>
              <tr>
                <td><strong>Foto Buram / Tidak Fokus (IMAGE_TOO_BLURRY)</strong></td>
                <td><code style="color:#EF4444;">422 Unprocessable</code></td>
                <td><code>billable: false</code></td>
                <td><strong style="color:#10B981;">Rp 0 (Gratis)</strong></td>
              </tr>
            </tbody>
          </table>

          <h3 style="font-size:15px; margin-top:20px;">Contoh Respon Foto Buram (HTTP 422 Non-Billable):</h3>
          <div class="docs-code-box">
            <div class="docs-code-header">
              <span style="font-size:12px; color:#F87171; font-weight:700; font-family:'JetBrains Mono', monospace;">Status: 422 Unprocessable Entity</span>
            </div>
            <pre class="docs-code-pre">{
  "statusCode": 422,
  "error": "Unprocessable Entity",
  "code": "IMAGE_TOO_BLURRY",
  "message": "Foto label terlalu buram untuk diproses secara akurat. Mohon ambil ulang dengan fokus tajam.",
  "billable": false,
  "price": 0
}</pre>
          </div>
        </section>

        <!-- Section 8: Webhooks -->
        <section class="docs-section" id="docs-webhooks">
          <h2>🔔 Webhook Notifikasi &amp; Signature HMAC-SHA256</h2>
          <p>
            Untuk integrasi asinkron (misal: sistem X-Ray bandara yang langsung melanjutkan barang ke conveyor setelah label terverifikasi), AirOCR mengirimkan webhook real-time ke URL endpoint server Anda.
          </p>
          <p>
            Setiap webhook dikirim dengan header verifikasi keamanan:
            <br><code>X-AirOCR-Signature: sha256=xxxxxxxxxxxxxxxx</code>
          </p>
          <div class="docs-code-box">
            <div class="docs-code-header">
              <span style="font-size:12px; color:#94A3B8; font-family:'JetBrains Mono', monospace;">Verifikasi Webhook (Node.js Express)</span>
              <button class="docs-copy-btn" onclick="copyDocsCode('code-webhook-verify')">📋 Salin</button>
            </div>
            <pre class="docs-code-pre" id="code-webhook-verify">const crypto = require('crypto');

app.post('/webhook/airocr', (req, res) => {
  const signature = req.headers['x-airocr-signature'];
  const webhookSecret = process.env.AIROCR_WEBHOOK_SECRET;

  const expectedSignature = 'sha256=' + crypto
    .createHmac('sha256', webhookSecret)
    .update(JSON.stringify(req.body))
    .digest('hex');

  if (signature !== expectedSignature) {
    return res.status(401).send('Signature webhook tidak valid.');
  }

  const event = req.body;
  if (event.event_type === 'scan.completed') {
    console.log('Label diproses:', event.data.awb.raw);
    // Jalankan integrasi ke WMS / X-Ray sorter
  }

  res.status(200).json({ received: true });
});</pre>
          </div>
        </section>

        <!-- CTA Box -->
        <div style="padding:28px 32px; background:linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%); color:#fff; border-radius:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:20px;">
          <div>
            <h3 style="margin:0 0 6px; font-size:20px; color:#fff;">Siap Mengintegrasikan AirOCR ke Sistem Anda?</h3>
            <p style="margin:0; font-size:14px; color:#93C5FD;">Dapatkan akun Sandbox gratis dan konsultasikan integrasi dengan tim teknis PT. Anugerah Bakti Prima.</p>
          </div>
          <div style="display:flex; gap:10px;">
            <button class="btn btn-emerald btn-sm" onclick="openDemoModal('AirOCR')">🔑 Request API Key Sandbox →</button>
            <a href="#kontak" class="btn btn-outline btn-sm" style="color:#fff; border-color:rgba(255,255,255,0.4);">Hubungi Tim Sales</a>
          </div>
        </div>
      </main>
    </div>
  `;
}

/* ==========================================
 * 4. HALAMAN VENDOR
 * ========================================== */
function renderVendorPage(container) {
  container.innerHTML = `
    <section class="mp-hero" style="padding:52px 0 60px;">
      <div class="wrap mp-hero-grid">
        <div>
          <div class="mp-eyebrow">● Program Mitra Vendor</div>
          <h1>Jual produk SaaS Anda di <span>Marketplace ABP</span>.</h1>
          <p class="lede">Kami membuka etalase untuk vendor perangkat lunak lain. Anda fokus membangun produk, kami bantu pemasaran, penagihan, dan onboarding ke klien instansi, kampus, dan UMKM.</p>
          <button class="btn btn-primary" onclick="openVendorModal()">Daftarkan Produk Anda →</button>
        </div>
        <div class="mp-hero-card">
          <div class="mp-hero-card-stats">
            ${Object.values(VENDORS).map(v => `<div class="mp-stat-box" style="grid-column:1/-1;"><b style="font-size:16px;">${v.verified ? '✔ ' : ''}${escapeHtml(v.name)}</b><span>${PRODUCTS.filter(p => p.vendor === v.id).length} produk aktif · ${escapeHtml(v.company)}</span></div>`).join('')}
          </div>
        </div>
      </div>
    </section>
    <section style="padding:48px 0 80px;">
      <div class="wrap">
        <div class="features-grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));">
          ${[
            ['Etalase & Halaman Produk', 'Produk Anda tampil di etalase dengan galeri, fitur, dan harga transparan.'],
            ['Checkout & Invoice Terpusat', 'Pembeli checkout langsung; invoice dan konfirmasi pembayaran dikelola marketplace.'],
            ['Kurasi & Verifikasi', 'Setiap produk ditinjau sebelum tayang agar kualitas etalase terjaga.'],
            ['Akses Jaringan Klien', 'Instansi, kampus, gereja, dan UMKM dari jaringan ABP.']
          ].map(f => `<div class="feature-card"><h4>${f[0]}</h4><p>${f[1]}</p></div>`).join('')}
        </div>
        <div class="content-panel" style="margin-top:28px;">
          <h2>Alur menjadi vendor</h2>
          <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:18px;">
            ${['Kirim pengajuan produk', 'Kurasi & demo dengan tim ABP', 'Finalisasi kemitraan & standar layanan', 'Produk tayang di etalase'].map((s, i) => `
              <div style="display:flex; gap:10px; align-items:center;"><div class="step-num-circle">${i + 1}</div><strong style="font-size:14px;">${s}</strong></div>`).join('')}
          </div>
        </div>
      </div>
    </section>`;
}

/* ==========================================
 * 5. CONTACT US
 * ========================================== */
function renderContactPage(container) {
  container.innerHTML = `
    <section class="mp-hero" style="padding:44px 0 56px;">
      <div class="wrap">
        <div class="mp-eyebrow">● Contact Us</div>
        <h1 style="font-size:clamp(28px,3.6vw,40px);">Hubungi Tim ${CONFIG.companyName}</h1>
        <p class="lede" style="margin:0;">Pertanyaan produk, penawaran khusus, atau bantuan pembayaran. Pesan dari form ini langsung masuk ke email kami.</p>
      </div>
    </section>
    <section style="padding:40px 0 80px;">
      <div class="wrap contact-page-grid">
        <div class="contact-info-card">
          <h3 style="color:#fff; margin-bottom:8px;">${CONFIG.companyName}</h3>
          <p style="color:rgba(255,255,255,0.65); font-size:14px; margin:0 0 10px;">Operator Marketplace SaaS Indonesia</p>
          ${CONFIG.address ? `
          <div class="contact-info-item">
            <div class="contact-icon-box">📍</div>
            <div><strong>Alamat</strong><div style="color:rgba(255,255,255,0.75); font-size:14px;">${CONFIG.address}</div></div>
          </div>` : ''}
          <div class="contact-info-item">
            <div class="contact-icon-box">✉️</div>
            <div><strong>Email</strong><div><a href="mailto:${CONFIG.email}" style="color:#A5B4FC; font-size:14px;">${CONFIG.email}</a></div></div>
          </div>
          <div class="contact-info-item">
            <div class="contact-icon-box">📞</div>
            <div><strong>No. Telepon / WhatsApp</strong><div><a href="https://wa.me/${CONFIG.phoneWA}" target="_blank" style="color:#A5B4FC; font-size:14px;">${CONFIG.phoneDisplay}</a></div></div>
          </div>
          <div class="contact-info-item">
            <div class="contact-icon-box">🕘</div>
            <div><strong>Jam Layanan</strong><div style="color:rgba(255,255,255,0.75); font-size:14px;">Senin–Jumat, 08.00–17.00 WIB</div></div>
          </div>
          ${CONFIG.address ? `<iframe title="Peta lokasi" src="https://www.google.com/maps?q=${encodeURIComponent(CONFIG.address)}&output=embed" style="width:100%; height:200px; border:0; border-radius:12px; margin-top:14px;" loading="lazy"></iframe>` : ''}
        </div>

        <div class="checkout-card" style="margin:0;">
          <h2 style="font-size:22px; margin-bottom:6px;">Kirim Pesan</h2>
          <p style="color:var(--ink-muted); font-size:14px; margin:0 0 18px;">Dikirim ke <strong>${CONFIG.email}</strong>.</p>
          <form id="contact-form" onsubmit="handleContactSubmit(event)">
            <div class="field-row">
              <div class="field"><label for="c-nama">Nama Lengkap *</label><input type="text" id="c-nama" required placeholder="Nama Anda"></div>
              <div class="field"><label for="c-instansi">Instansi / Perusahaan</label><input type="text" id="c-instansi" placeholder="Nama organisasi"></div>
            </div>
            <div class="field-row">
              <div class="field"><label for="c-email">Email *</label><input type="email" id="c-email" required placeholder="nama@email.com"></div>
              <div class="field"><label for="c-phone">No. Telepon / WhatsApp</label><input type="tel" id="c-phone" placeholder="0812-xxxx-xxxx"></div>
            </div>
            <div class="field">
              <label for="c-topik">Topik *</label>
              <select id="c-topik" required>
                <option>Pertanyaan Produk</option>
                <option>Permintaan Penawaran / Bundling</option>
                <option>Bantuan Pembayaran & Invoice</option>
                <option>Kemitraan Vendor</option>
                <option>Lainnya</option>
              </select>
            </div>
            <div class="field"><label for="c-pesan">Pesan *</label><textarea id="c-pesan" required placeholder="Tulis pesan Anda..."></textarea></div>
            <button type="submit" class="btn btn-primary">Kirim Pesan →</button>
            <p id="contact-status" style="font-size:13.5px; margin:0;"></p>
          </form>
        </div>
      </div>
    </section>`;
}

/* ==========================================
 * 6. CHECKOUT
 * ========================================== */
function renderCheckoutPage(container) {
  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = `
      <section class="checkout-section"><div class="wrap" style="text-align:center; padding:60px 0;">
        <div style="font-size:48px;">🛒</div>
        <h2>Keranjang Anda kosong</h2>
        <p style="color:var(--ink-muted);">Pilih produk dari etalase untuk mulai checkout.</p>
        <a href="#home" class="btn btn-primary">Ke Etalase</a>
      </div></section>`;
    return;
  }
  const saved = JSON.parse(localStorage.getItem('abp_customer') || '{}');

  container.innerHTML = `
    <div class="pdp-breadcrumb"><div class="wrap"><a href="#home">Etalase</a> / Keranjang / <strong style="color:var(--ink);">Checkout</strong></div></div>
    <section class="checkout-section">
      <div class="wrap checkout-grid">
        <form id="checkout-form" onsubmit="handleCheckoutSubmit(event)" style="display:block;">
          <div class="checkout-card">
            <div class="checkout-step-head"><div class="step-num-circle">1</div><h3 style="font-size:18px;">Data Pemesan</h3></div>
            <div style="display:flex; flex-direction:column; gap:14px;">
              <div class="field-row">
                <div class="field"><label for="co-nama">Nama Lengkap *</label><input id="co-nama" required value="${escapeHtml(saved.nama || '')}" placeholder="Nama penanggung jawab"></div>
                <div class="field"><label for="co-instansi">Instansi / Perusahaan *</label><input id="co-instansi" required value="${escapeHtml(saved.instansi || '')}" placeholder="Nama PT, kampus, gereja, toko, dll."></div>
              </div>
              <div class="field-row">
                <div class="field"><label for="co-email">Email *</label><input id="co-email" type="email" required value="${escapeHtml(saved.email || '')}" placeholder="nama@instansi.id"></div>
                <div class="field"><label for="co-phone">No. WhatsApp *</label><input id="co-phone" type="tel" required value="${escapeHtml(saved.phone || '')}" placeholder="0812-xxxx-xxxx"></div>
              </div>
              <div class="field-row">
                <div class="field"><label for="co-npwp">NPWP (opsional, untuk faktur)</label><input id="co-npwp" value="${escapeHtml(saved.npwp || '')}" placeholder="00.000.000.0-000.000"></div>
                <div class="field"><label for="co-alamat">Alamat Penagihan</label><input id="co-alamat" value="${escapeHtml(saved.alamat || '')}" placeholder="Kota / alamat lengkap"></div>
              </div>
              <div class="field"><label for="co-catatan">Catatan untuk tim onboarding</label><textarea id="co-catatan" placeholder="Jumlah cabang, data yang perlu dimigrasi, jadwal yang diinginkan..."></textarea></div>
            </div>
          </div>

          <div class="checkout-card">
            <div class="checkout-step-head"><div class="step-num-circle">2</div><h3 style="font-size:18px;">Metode Pembayaran</h3></div>
            <div class="payment-methods-grid">
              ${[
                ['transfer', 'Transfer Bank', 'BCA / BRI, konfirmasi manual'],
                ['qris', 'QRIS', 'Semua e-wallet & mobile banking']
              ].map(m => `
                <div class="pay-method-option ${selectedPayment === m[0] ? 'selected' : ''}" data-method="${m[0]}" onclick="selectPayment('${m[0]}')">
                  <strong>${m[1]}</strong><small>${m[2]}</small>
                </div>`).join('')}
            </div>
            <label style="display:flex; gap:10px; font-size:13px; color:var(--ink-muted); cursor:pointer;">
              <input type="checkbox" required style="accent-color:var(--primary); margin-top:3px;">
              Saya menyetujui bahwa langganan dibayar di muka sesuai periode yang dipilih dan aktivasi dilakukan setelah pembayaran terkonfirmasi.
            </label>
          </div>
        </form>

        <div>
          <div class="checkout-card" style="position:sticky; top:86px;">
            <div class="checkout-step-head"><div class="step-num-circle">3</div><h3 style="font-size:18px;">Ringkasan Pesanan</h3></div>
            <div id="checkout-summary"></div>
          </div>
        </div>
      </div>
    </section>`;

  renderCheckoutSummary();
}

function renderCheckoutSummary() {
  const el = document.getElementById('checkout-summary');
  if (!el) return;
  const cart = getCart();
  const t = cartTotals(cart);
  el.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:16px;">
      ${cart.map(item => {
        const p = getProduct(item.id);
        if (!p) return '';
        return `<div class="cart-item-card">
          <div class="cart-item-top">
            <div><strong>${escapeHtml(p.name)}</strong><br><small style="color:var(--ink-light);">${escapeHtml(getVendor(p).name)}</small></div>
            <button type="button" class="cart-item-remove" onclick="removeFromCart('${p.id}')">Hapus</button>
          </div>
          ${cartItemControlsHTML(item)}
        </div>`;
      }).join('')}
    </div>
    <div class="buy-breakdown">
      <div class="buy-breakdown-row"><span>Onboarding & Migrasi</span><span class="mono">${rupiah(t.onboarding)}</span></div>
      <div class="buy-breakdown-row"><span>Langganan Cloud</span><span class="mono">${rupiah(t.subscription)}</span></div>
      <div class="buy-breakdown-total"><span>Total Bayar</span><span class="mono">${rupiah(t.total)}</span></div>
    </div>
    <button type="submit" form="checkout-form" class="btn btn-primary full-width" id="checkout-submit-btn">${t.total === 0 ? 'Aktifkan Gratis →' : 'Buat Pesanan & Terbitkan Invoice →'}</button>
    <p style="font-size:12px; color:var(--ink-light); margin:10px 0 0; text-align:center;">Detail pesanan akan dikirim ke ${CONFIG.email} dan WhatsApp tim ABP.</p>`;
}

window.selectPayment = function (m) {
  selectedPayment = m;
  document.querySelectorAll('.pay-method-option').forEach(el => el.classList.toggle('selected', el.dataset.method === m));
};

function generateOrderNo() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `ABP-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${Math.floor(1000 + Math.random() * 9000)}`;
}

function getOrders() {
  try { return JSON.parse(localStorage.getItem('abp_orders') || '[]'); } catch { return []; }
}

window.handleCheckoutSubmit = async function (e) {
  e.preventDefault();
  const cart = getCart();
  if (!cart.length) return;
  const btn = document.getElementById('checkout-submit-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Memproses pesanan...'; }

  const customer = {
    nama: document.getElementById('co-nama').value.trim(),
    instansi: document.getElementById('co-instansi').value.trim(),
    email: document.getElementById('co-email').value.trim(),
    phone: document.getElementById('co-phone').value.trim(),
    npwp: document.getElementById('co-npwp').value.trim(),
    alamat: document.getElementById('co-alamat').value.trim()
  };
  localStorage.setItem('abp_customer', JSON.stringify(customer));

  const totals = cartTotals(cart);
  const order = {
    orderNo: generateOrderNo(),
    createdAt: new Date().toISOString(),
    customer,
    catatan: document.getElementById('co-catatan').value.trim(),
    payment: totals.total === 0 ? 'free' : selectedPayment,
    items: cart.map(item => {
      const p = getProduct(item.id);
      const t = lineTotals(item);
      return {
        id: p.id, name: p.name, vendor: getVendor(p).name, unit: p.unit,
        qty: item.qty, months: item.months, monthly: p.monthly,
        onboarding: t.onboarding, subscription: t.subscription, total: t.total
      };
    }),
    totals,
    status: totals.total === 0 ? 'Aktivasi Gratis' : 'Menunggu Pembayaran'
  };

  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem('abp_orders', JSON.stringify(orders));

  const itemsText = order.items.map((it, i) =>
    `${i + 1}. ${it.name} (${it.vendor}) — ${it.qty} ${it.unit} × ${it.months} bln = ${rupiah(it.subscription)}; onboarding ${rupiah(it.onboarding)}; subtotal ${rupiah(it.total)}`
  ).join('\n');

  await sendToEmail({
    _subject: `[PESANAN BARU] ${order.orderNo} — ${customer.instansi} — ${rupiah(totals.total)}`,
    'Jenis': 'Pesanan Marketplace',
    'No. Pesanan': order.orderNo,
    'Nama': customer.nama,
    'Instansi': customer.instansi,
    'Email': customer.email,
    'WhatsApp': customer.phone,
    'NPWP': customer.npwp || '-',
    'Alamat Penagihan': customer.alamat || '-',
    'Metode Pembayaran': paymentLabel(order.payment),
    'Item Pesanan': itemsText,
    'Total Onboarding': rupiah(totals.onboarding),
    'Total Langganan': rupiah(totals.subscription),
    'TOTAL': rupiah(totals.total),
    'Catatan': order.catatan || '-'
  });
  await logLead({ type: 'Pesanan', nama: customer.nama, instansi: customer.instansi, email: customer.email, phone: customer.phone, produk: order.items.map(i => i.name).join(', '), pesan: `${order.orderNo} · ${rupiah(totals.total)} · ${paymentLabel(order.payment)}` });

  saveCart([]);
  window.location.hash = `#invoice/${encodeURIComponent(order.orderNo)}`;
};

function paymentLabel(m) {
  return { transfer: 'Transfer Bank', qris: 'QRIS', invoice: 'Invoice / PO (termin)', free: 'Gratis' }[m] || m;
}

/* ==========================================
 * 7. INVOICE
 * ========================================== */
function renderInvoicePage(container, orderNo) {
  const order = getOrders().find(o => o.orderNo === orderNo);
  if (!order) {
    container.innerHTML = `<div class="wrap" style="padding:100px 0; text-align:center;"><h2>Invoice tidak ditemukan</h2><p style="color:var(--ink-muted);">Invoice hanya tersimpan di perangkat tempat pesanan dibuat.</p><a href="#home" class="btn btn-primary">Ke Etalase</a></div>`;
    return;
  }
  const c = order.customer;
  const date = new Date(order.createdAt);
  const due = new Date(date.getTime() + 3 * 86400000);
  const fmtDate = (d) => d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  const waText = encodeURIComponent(
    `Halo ${CONFIG.companyName}, saya ${c.nama} dari ${c.instansi}.\n` +
    `Saya telah membuat pesanan *${order.orderNo}* senilai *${rupiah(order.totals.total)}* (${paymentLabel(order.payment)}).\n` +
    order.items.map(i => `- ${i.name}: ${i.qty} ${i.unit} × ${i.months} bln`).join('\n') +
    `\nMohon konfirmasi & instruksi selanjutnya. Terima kasih.`
  );
  const mailLink = mailtoFallback(
    `[PESANAN] ${order.orderNo} — ${c.instansi}`,
    `Halo ${CONFIG.companyName},\n\nBerikut detail pesanan kami:\nNo. Pesanan: ${order.orderNo}\nNama: ${c.nama}\nInstansi: ${c.instansi}\nEmail: ${c.email}\nWhatsApp: ${c.phone}\nMetode Pembayaran: ${paymentLabel(order.payment)}\n\nItem:\n` +
    order.items.map(i => `- ${i.name} (${i.vendor}): ${i.qty} ${i.unit} × ${i.months} bln = ${rupiah(i.total)}`).join('\n') +
    `\n\nTotal Onboarding: ${rupiah(order.totals.onboarding)}\nTotal Langganan: ${rupiah(order.totals.subscription)}\nTOTAL BAYAR: ${rupiah(order.totals.total)}`
  );

  let payBlock = '';
  if (order.payment === 'transfer') {
    payBlock = `
      <h4 style="margin-bottom:10px;">Instruksi Transfer Bank</h4>
      ${CONFIG.bankAccounts.map(b => `<div style="display:flex; justify-content:space-between; padding:10px 14px; background:var(--surface); border:1px solid var(--line); border-radius:10px; margin-bottom:8px;"><span><strong>${b.bank}</strong> · a.n. ${escapeHtml(b.holder)}</span><span class="mono" style="font-weight:800;">${b.number}</span></div>`).join('')}
      <p style="font-size:13px; color:var(--ink-muted);">Transfer tepat <strong class="mono">${rupiah(order.totals.total)}</strong> dan cantumkan berita <strong class="mono">${order.orderNo}</strong>. Kirim bukti transfer via WhatsApp.</p>`;
  } else if (order.payment === 'qris') {
    const qrData = `ABP-PAYMENT|${order.orderNo}|${order.totals.total}`;
    payBlock = `
      <h4 style="margin-bottom:10px;">Pembayaran QRIS</h4>
      <div style="display:flex; gap:20px; align-items:center; flex-wrap:wrap;">
        <div style="border:1px solid var(--line); border-radius:12px; padding:10px; background:#fff;"><img src="${qrgenUrl(qrData, 220)}" width="180" height="180" alt="Kode pembayaran"></div>
        <p style="font-size:13px; color:var(--ink-muted); max-width:40ch;">Kode QRIS resmi merchant ${CONFIG.companyName} akan dikirim tim kami via WhatsApp/email untuk nominal <strong class="mono">${rupiah(order.totals.total)}</strong>. Kode di samping adalah referensi pesanan Anda.</p>
      </div>`;
  } else if (order.payment === 'invoice') {
    payBlock = `<h4>Invoice / Purchase Order</h4><p style="font-size:13.5px; color:var(--ink-muted);">Tim kami akan menghubungi Anda untuk dokumen penawaran resmi, PO, dan skema termin pembayaran.</p>`;
  } else {
    payBlock = `<h4>Aktivasi Gratis</h4><p style="font-size:13.5px; color:var(--ink-muted);">Tidak ada pembayaran. Akun Anda akan diaktifkan dan detail akses dikirim ke ${escapeHtml(c.email)}.</p>`;
  }

  container.innerHTML = `
    <section class="checkout-section">
      <div class="wrap">
        <div class="no-print" style="max-width:900px; margin:0 auto 20px; background:var(--emerald-soft); border:1px solid var(--emerald); border-radius:14px; padding:16px 20px; display:flex; justify-content:space-between; align-items:center; gap:14px; flex-wrap:wrap;">
          <div><strong style="color:var(--emerald-dark);">✓ Pesanan berhasil dibuat</strong><div style="font-size:13.5px; color:var(--ink-soft);">Detail pesanan telah diteruskan ke ${CONFIG.email}. Konfirmasi via WhatsApp agar lebih cepat diproses.</div></div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a class="btn btn-emerald btn-sm" target="_blank" href="https://wa.me/${CONFIG.phoneWA}?text=${waText}">Konfirmasi via WhatsApp</a>
            <a class="btn btn-outline btn-sm" href="${mailLink}">Kirim via Email</a>
            <button class="btn btn-outline btn-sm" onclick="window.print()">Cetak / Simpan PDF</button>
          </div>
        </div>

        <div class="invoice-box">
          <div class="invoice-top">
            <div>
              <div class="mark"><div class="mark-logo-box">ABP</div><div class="mark-text-group"><span class="mark-title">${CONFIG.companyName}</span><span class="mark-subtitle">SaaS Marketplace</span></div></div>
              <div style="font-size:12.5px; color:var(--ink-muted); margin-top:10px; max-width:42ch;">${CONFIG.address ? `${CONFIG.address}<br>` : ''}${CONFIG.email} · ${CONFIG.phoneDisplay}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:26px; font-weight:800; letter-spacing:0.04em;">INVOICE</div>
              <div class="mono" style="font-weight:700;">${order.orderNo}</div>
              <div style="font-size:13px; color:var(--ink-muted);">Tanggal: ${fmtDate(date)}<br>Jatuh tempo: ${fmtDate(due)}</div>
              <span class="lead-tag ${order.payment === 'free' ? 'tag-order' : 'tag-contact'}" style="margin-top:8px;">${escapeHtml(order.status)}</span>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; font-size:14px;">
            <div><div style="font-size:11.5px; font-weight:800; color:var(--ink-light); text-transform:uppercase;">Ditagihkan kepada</div><strong>${escapeHtml(c.instansi)}</strong><br>${escapeHtml(c.nama)}<br>${escapeHtml(c.email)} · ${escapeHtml(c.phone)}${c.npwp ? `<br>NPWP: ${escapeHtml(c.npwp)}` : ''}${c.alamat ? `<br>${escapeHtml(c.alamat)}` : ''}</div>
            <div><div style="font-size:11.5px; font-weight:800; color:var(--ink-light); text-transform:uppercase;">Metode pembayaran</div><strong>${paymentLabel(order.payment)}</strong></div>
          </div>

          <div style="overflow-x:auto;">
          <table class="invoice-table">
            <thead><tr><th>Produk</th><th>Detail</th><th style="text-align:right;">Onboarding</th><th style="text-align:right;">Langganan</th><th style="text-align:right;">Subtotal</th></tr></thead>
            <tbody>
              ${order.items.map(it => `
                <tr>
                  <td><strong>${escapeHtml(it.name)}</strong><br><small style="color:var(--ink-light);">Vendor: ${escapeHtml(it.vendor)}</small></td>
                  <td style="font-size:13px;">${it.monthly ? `${rupiah(it.monthly)} × ${it.qty} ${escapeHtml(it.unit)} × ${it.months} bln` : 'Gratis'}</td>
                  <td class="mono" style="text-align:right;">${rupiah(it.onboarding)}</td>
                  <td class="mono" style="text-align:right;">${rupiah(it.subscription)}</td>
                  <td class="mono" style="text-align:right; font-weight:800;">${rupiah(it.total)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
          </div>

          <div style="display:flex; justify-content:flex-end;">
            <div style="min-width:300px;" class="buy-breakdown">
              <div class="buy-breakdown-row"><span>Total Onboarding</span><span class="mono">${rupiah(order.totals.onboarding)}</span></div>
              <div class="buy-breakdown-row"><span>Total Langganan</span><span class="mono">${rupiah(order.totals.subscription)}</span></div>
              <div class="buy-breakdown-total"><span>TOTAL</span><span class="mono">${rupiah(order.totals.total)}</span></div>
            </div>
          </div>

          <div style="margin-top:24px; padding-top:20px; border-top:1px dashed var(--line-strong);">${payBlock}</div>
          <p style="font-size:12px; color:var(--ink-light); margin-top:24px;">Langganan cloud sudah termasuk maintenance. Masa aktif dihitung sejak akun diaktifkan setelah pembayaran terkonfirmasi.</p>
        </div>

        <div class="no-print" style="text-align:center; margin-top:24px;"><a href="#home" class="btn btn-outline">← Kembali ke Etalase</a></div>
      </div>
    </section>`;
}

/* ==========================================
 * PENGIRIMAN EMAIL & LOG
 * ========================================== */
async function sendToEmail(fields) {
  try {
    const res = await fetch(CONFIG.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ _template: 'table', _captcha: 'false', ...fields })
    });
    const data = await res.json().catch(() => ({}));
    const ok = res.ok && String(data.success) !== 'false';
    return { ok, message: data.message || '' };
  } catch (err) {
    console.warn('Gagal mengirim email via FormSubmit:', err);
    return { ok: false, message: err.message || 'network_error' };
  }
}

// Helper untuk memicu email aktivasi FormSubmit melalui form POST standar (bukan AJAX)
window.triggerFormSubmitActivation = function () {
  const f = document.createElement('form');
  f.method = 'POST';
  f.action = `https://formsubmit.co/${CONFIG.email}`;
  f.target = '_blank';
  const inputs = {
    _subject: 'Aktivasi Form Website PT. Anugerah Bakti Prima',
    _captcha: 'false',
    Pesan: 'Ini adalah pengiriman awal untuk mengaktifkan notifikasi email FormSubmit di ' + CONFIG.email
  };
  Object.entries(inputs).forEach(([k, v]) => {
    const inp = document.createElement('input');
    inp.type = 'hidden';
    inp.name = k;
    inp.value = v;
    f.appendChild(inp);
  });
  document.body.appendChild(f);
  f.submit();
  f.remove();
};

async function logLead(lead) {
  lead.timestamp = new Date().toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' }) + ' WIB';
  const backup = JSON.parse(localStorage.getItem('abp_leads_backup') || '[]');
  backup.unshift(lead);
  localStorage.setItem('abp_leads_backup', JSON.stringify(backup));
  try {
    const res = await fetch('/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) });
    return res.ok;
  } catch (err) {
    return false;
  }
}

function mailtoFallback(subject, body) {
  return `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

window.handleContactSubmit = async function (e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const status = document.getElementById('contact-status');
  const data = {
    nama: document.getElementById('c-nama').value.trim(),
    instansi: document.getElementById('c-instansi').value.trim(),
    email: document.getElementById('c-email').value.trim(),
    phone: document.getElementById('c-phone').value.trim(),
    topik: document.getElementById('c-topik').value,
    pesan: document.getElementById('c-pesan').value.trim()
  };
  btn.disabled = true; btn.textContent = 'Mengirim...';

  const [emailResult, apiSaved] = await Promise.all([
    sendToEmail({
      _subject: `[Contact Us] ${data.topik} — ${data.nama}`,
      _replyto: data.email,
      'Jenis': 'Contact Us', 'Nama': data.nama, 'Instansi': data.instansi || '-', 'Email': data.email,
      'Telepon': data.phone || '-', 'Topik': data.topik, 'Pesan': data.pesan
    }),
    logLead({ type: 'Kontak', nama: data.nama, instansi: data.instansi, email: data.email, phone: data.phone, produk: data.topik, pesan: data.pesan })
  ]);

  const body = `Nama: ${data.nama}\nInstansi: ${data.instansi || '-'}\nEmail: ${data.email}\nTelepon: ${data.phone || '-'}\nTopik: ${data.topik}\n\n${data.pesan}`;
  const mailHref = mailtoFallback(`[Contact Us] ${data.topik} — ${data.nama}`, body);
  const waHref = `https://wa.me/${CONFIG.phoneWA}?text=${encodeURIComponent(`Halo ${CONFIG.companyName}, saya ${data.nama} (${data.instansi || '-'}).\nTopik: ${data.topik}\n\n${data.pesan}`)}`;

  if (emailResult.ok) {
    status.innerHTML = `<span style="color:var(--emerald-dark); font-weight:700;">✓ Pesan berhasil dikirim ke ${CONFIG.email}.</span>`;
    e.target.reset();
    btn.disabled = false;
    btn.textContent = 'Kirim Pesan →';
  } else {
    const needsActivation = /activation|activate/i.test(emailResult.message);
    status.innerHTML = `
      <div style="background:var(--emerald-soft); border:1px solid var(--emerald); border-radius:10px; padding:12px 14px; margin-top:6px;">
        <div style="color:var(--emerald-dark); font-weight:700; margin-bottom:4px;">✓ Pesan Anda telah tercatat di sistem${apiSaved ? ' & Portal Admin' : ''}.</div>
        <div style="font-size:13px; color:var(--ink-soft); margin-bottom:10px;">
          ${needsActivation
            ? `Untuk mengaktifkan pengiriman otomatis ke inbox <strong>${CONFIG.email}</strong>, cek email dari <em>FormSubmit</em> di inbox/spam Anda lalu klik <strong>Activate Form</strong>, atau klik tombol aktivasi di bawah.`
            : `Teruskan juga pesan ini langsung melalui Email atau WhatsApp:`}
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <a href="${mailHref}" class="btn btn-primary btn-xs">✉️ Kirim via Aplikasi Email</a>
          <a href="${waHref}" target="_blank" class="btn btn-emerald btn-xs">💬 Kirim via WhatsApp</a>
          ${needsActivation ? `<button type="button" onclick="triggerFormSubmitActivation()" class="btn btn-outline btn-xs">⚡ Kirim Ulang Link Aktivasi FormSubmit</button>` : ''}
        </div>
      </div>`;
    e.target.reset();
    btn.disabled = false;
    btn.textContent = 'Kirim Pesan →';
  }
};

/* ==========================================
 * MODAL: DEMO, VENDOR, LIGHTBOX
 * ========================================== */
window.openDemoModal = function (productName = '') {
  const select = document.getElementById('demo-produk');
  const title = document.getElementById('demo-modal-title');
  if (productName && select) {
    title.textContent = `Jadwalkan Demo ${productName}`;
    for (const opt of select.options) {
      if (opt.value.toLowerCase() === productName.toLowerCase()) { opt.selected = true; break; }
    }
  } else if (title) {
    title.textContent = 'Jadwalkan Demo & Konsultasi Implementasi';
  }
  document.getElementById('demo-modal').classList.add('open');
};
window.closeDemoModal = () => { const m = document.getElementById('demo-modal'); if (m) m.classList.remove('open'); };
window.openVendorModal = () => document.getElementById('vendor-modal').classList.add('open');
window.closeVendorModal = () => { const m = document.getElementById('vendor-modal'); if (m) m.classList.remove('open'); };

window.openImageModal = function (src, caption) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption || 'Pratinjau Antarmuka';
  document.getElementById('image-modal').classList.add('open');
};
window.closeImageModal = () => { const m = document.getElementById('image-modal'); if (m) m.classList.remove('open'); };

/* ==========================================
 * INTERACTIVE GUIDED TOUR & GATED DEMO MODAL
 * ========================================== */
function renderGuidedTourHTML(p) {
  const images = productImages(p);
  const pages = (productsContent[p.id] && productsContent[p.id].pages_text) || [];
  if (!images.length) return '';

  const slides = images.map((src, i) => {
    const raw = (pages[i] || '').trim();
    const parts = raw.split(/\s+—\s+|\n/);
    const title = (parts[0] || `Tampilan ${i + 1}`).replace(/^[^\w]+/, '').trim();
    const desc = parts.slice(1).join(' ').trim() || `Cuplikan antarmuka modul utama ${p.name}.`;
    return { src, title, desc };
  });

  window._guidedTourState = { productId: p.id, productName: p.name, slides, index: 0 };
  const videoUrl = (VIDEO_WALKTHROUGHS[p.id] || '').trim();
  const videoEmbed = getVideoEmbedHtml(videoUrl, p.name);
  const unlocked = isDemoUnlocked(p.id);
  const first = slides[0];

  return `
    <div class="content-panel guided-tour-panel" id="pdp-guided-tour">
      <div class="guided-tour-header">
        <div>
          <span class="free-mini-pill" style="background:#E0F2FE; color:#0369A1; margin-bottom:6px; display:inline-block;">PREVIEW INTERAKTIF</span>
          <h2 style="margin:0; font-size:21px;">Tur Produk &amp; Video Walkthrough ${escapeHtml(p.name)}</h2>
        </div>
        <div class="guided-tour-tabs" role="tablist">
          <button type="button" class="guided-tour-tab active" id="tour-tab-slides" onclick="switchTourTab('slides')">🧭 Guided Tour (${slides.length})</button>
          <button type="button" class="guided-tour-tab" id="tour-tab-video" onclick="switchTourTab('video')">🎬 Video Walkthrough</button>
        </div>
      </div>

      <div id="tour-pane-slides">
        <div class="guided-tour-stage">
          <div class="guided-tour-img-wrap" oncontextmenu="return false;">
            <img id="tour-slide-img" src="${first.src}" alt="${escapeHtml(p.name)} — ${escapeHtml(first.title)}" draggable="false">
            <div class="guided-tour-watermark">
              <div class="guided-tour-watermark-text">DEMO PREVIEW · ABP</div>
            </div>
            <div class="guided-tour-step-pill" id="tour-step-pill">Langkah 1 dari ${slides.length}</div>
            <div class="guided-tour-watermark-badge">🔒 Protected Preview · ${escapeHtml(CONFIG.companyName)}</div>
          </div>
          <div class="guided-tour-caption-bar">
            <div class="guided-tour-caption-text">
              <h4 id="tour-slide-title">${escapeHtml(first.title)}</h4>
              <p id="tour-slide-desc">${escapeHtml(first.desc)}</p>
            </div>
            <div class="guided-tour-nav">
              <button type="button" id="tour-prev-btn" onclick="tourStep(-1)" disabled>← Sebelumnya</button>
              <button type="button" id="tour-next-btn" onclick="tourStep(1)" ${slides.length <= 1 ? 'disabled' : ''}>Selanjutnya →</button>
            </div>
          </div>
          <div class="guided-tour-dots" id="tour-dots">
            ${slides.map((_, i) => `<button type="button" class="guided-tour-dot ${i === 0 ? 'active' : ''}" onclick="tourGoTo(${i})" aria-label="Langkah ${i + 1}"></button>`).join('')}
          </div>
        </div>
      </div>

      <div id="tour-pane-video" style="display:none;">
        ${videoEmbed || `
          <div class="guided-tour-video-placeholder">
            <div style="font-size:38px; margin-bottom:10px;">🎬</div>
            <h3 style="margin:0 0 8px; color:#ffffff; font-size:18px;">Video Walkthrough ${escapeHtml(p.name)}</h3>
            <p style="margin:0 auto 18px; max-width:500px; font-size:13.5px; color:#cbd5e1; line-height:1.6;">
              Video rekaman walkthrough 2 menit sedang dipersiapkan oleh tim Product Specialist kami. Sementara itu, Anda dapat menjelajahi <strong>Guided Tour (${slides.length} langkah)</strong> atau membuka langsung <strong>Akses Live Demo</strong>.
            </p>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" style="color:#fff; border-color:rgba(255,255,255,0.35);" onclick="switchTourTab('slides')">🧭 Lihat Guided Tour</button>
              <button type="button" class="btn btn-emerald btn-sm" onclick="openGatedDemoModal('${p.id}')">${unlocked ? '🔓 Buka Live Demo ↗' : '🔒 Buka Akses Live Demo →'}</button>
            </div>
          </div>
        `}
      </div>

      <div class="guided-tour-footer-cta">
        <div>
          <strong style="display:block; font-size:14.5px; color:#065f46;">Ingin mencoba langsung aplikasi ${escapeHtml(p.name)}?</strong>
          <span style="font-size:13px; color:#047857;">Isi data singkat (Nama, Instansi &amp; WhatsApp) untuk langsung membuka link Live Demo.</span>
        </div>
        <button type="button" class="btn btn-emerald btn-sm" onclick="openGatedDemoModal('${p.id}')">
          ${unlocked ? `🔓 Buka Live Demo ${escapeHtml(p.name)} ↗` : `🔒 Buka Akses Live Demo →`}
        </button>
      </div>
    </div>
  `;
}

window.switchTourTab = function (tab) {
  const sPane = document.getElementById('tour-pane-slides');
  const vPane = document.getElementById('tour-pane-video');
  const sTab = document.getElementById('tour-tab-slides');
  const vTab = document.getElementById('tour-tab-video');
  if (!sPane || !vPane) return;
  const isSlides = tab === 'slides';
  sPane.style.display = isSlides ? '' : 'none';
  vPane.style.display = isSlides ? 'none' : '';
  if (sTab) sTab.classList.toggle('active', isSlides);
  if (vTab) vTab.classList.toggle('active', !isSlides);
};

window.tourGoTo = function (idx) {
  const st = window._guidedTourState;
  if (!st || !st.slides.length) return;
  const clamped = Math.max(0, Math.min(idx, st.slides.length - 1));
  st.index = clamped;
  const slide = st.slides[clamped];
  const img = document.getElementById('tour-slide-img');
  const pill = document.getElementById('tour-step-pill');
  const title = document.getElementById('tour-slide-title');
  const desc = document.getElementById('tour-slide-desc');
  const prevBtn = document.getElementById('tour-prev-btn');
  const nextBtn = document.getElementById('tour-next-btn');
  if (img) { img.src = slide.src; img.alt = `${st.productName} — ${slide.title}`; }
  if (pill) pill.textContent = `Langkah ${clamped + 1} dari ${st.slides.length}`;
  if (title) title.textContent = slide.title;
  if (desc) desc.textContent = slide.desc;
  if (prevBtn) prevBtn.disabled = clamped === 0;
  if (nextBtn) nextBtn.disabled = clamped === st.slides.length - 1;
  document.querySelectorAll('#tour-dots .guided-tour-dot').forEach((d, i) => d.classList.toggle('active', i === clamped));
};

window.tourStep = function (delta) {
  const st = window._guidedTourState;
  if (!st) return;
  window.tourGoTo(st.index + delta);
};

function renderGatedDemoModalContent(productId) {
  const p = getProduct(productId);
  const body = document.getElementById('gated-demo-body');
  if (!p || !body) return;
  const links = getDemoLinks(p);
  const unlocked = isDemoUnlocked(p.id);

  if (unlocked) {
    const waText = encodeURIComponent(`Halo Tim ABP, saya baru saja membuka akses Live Demo ${p.name} di abpcloud.my.id dan ingin dibantu kredensial login / panduan singkat.`);
    body.innerHTML = `
      <div class="modal-header">
        <div class="modal-label"><span class="rule"></span> Akses Live Demo Terbuka</div>
        <h3>🔓 Live Demo ${escapeHtml(p.name)}</h3>
        <p>Terima kasih telah mendaftar. Silakan klik tautan di bawah ini untuk mencoba langsung aplikasi <strong>${escapeHtml(p.name)}</strong>.</p>
      </div>
      <div class="gated-unlock-banner">
        <strong>✓ Verifikasi Berhasil</strong> — Tautan akses demo ${escapeHtml(p.name)} aktif di browser Anda.
      </div>
      ${links.length ? `
        <div class="gated-links-list">
          ${links.map(l => {
            const isHash = l.url.startsWith('#');
            const target = isHash ? '' : 'target="_blank" rel="noopener"';
            const arrow = isHash ? '→' : '↗';
            return `
              <a href="${escapeHtml(l.url)}" ${target} class="gated-link-card">
                <div class="gated-link-icon">${l.icon || '🚀'}</div>
                <div class="gated-link-body">
                  <strong>${escapeHtml(l.label)} — ${escapeHtml(p.name)} ${arrow}</strong>
                  <span>${escapeHtml(l.sublabel || l.url)}</span>
                </div>
              </a>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="gated-unlock-banner" style="background:#EFF6FF; border-color:#BFDBFE; color:#1E40AF;">
          <strong>Sandbox Khusus Instansi:</strong> Akses Live Demo ${escapeHtml(p.name)} disiapkan khusus per instansi agar data uji tetap terisolasi. Klik tombol WhatsApp di bawah agar tim kami langsung mengirimkan tautan &amp; akun sandbox Anda.
        </div>
      `}
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <a href="https://wa.me/${CONFIG.phoneWA}?text=${waText}" target="_blank" rel="noopener" class="btn btn-primary full-width" style="text-align:center;">
          💬 Minta Akun Login / Panduan via WhatsApp →
        </a>
      </div>
    `;
    return;
  }

  body.innerHTML = `
    <div class="modal-header">
      <div class="modal-label"><span class="rule"></span> Gated Live Demo Access</div>
      <h3>🔒 Buka Akses Live Demo ${escapeHtml(p.name)}</h3>
      <p>Isi data singkat berikut untuk langsung membuka tautan Live Demo <strong>${escapeHtml(p.name)}</strong> secara otomatis.</p>
    </div>
    <form id="gated-demo-form" onsubmit="handleGatedDemoSubmit(event, '${p.id}')">
      <div class="field-row">
        <div class="field">
          <label for="gd-nama">Nama Lengkap *</label>
          <input type="text" id="gd-nama" required placeholder="Contoh: Budi Santoso">
        </div>
        <div class="field">
          <label for="gd-instansi">Nama Perusahaan / Instansi *</label>
          <input type="text" id="gd-instansi" required placeholder="PT, Kampus, Gereja, atau Toko">
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="gd-phone">No. WhatsApp *</label>
          <input type="tel" id="gd-phone" required placeholder="0812-xxxx-xxxx">
        </div>
        <div class="field">
          <label for="gd-email">Email Bisnis (Opsional)</label>
          <input type="email" id="gd-email" placeholder="nama@instansi.id">
        </div>
      </div>
      <button type="submit" class="btn btn-emerald full-width">🔓 Buka Link Live Demo Sekarang →</button>
      <div class="gated-privacy-note">🔒 Data Anda hanya digunakan tim ${escapeHtml(CONFIG.companyName)} untuk dukungan demo &amp; tidak dibagikan ke pihak ketiga.</div>
    </form>
  `;
}

window.openGatedDemoModal = function (productId) {
  renderGatedDemoModalContent(productId);
  const m = document.getElementById('gated-demo-modal');
  if (m) m.classList.add('open');
};

window.closeGatedDemoModal = function () {
  const m = document.getElementById('gated-demo-modal');
  if (m) m.classList.remove('open');
};

window.handleGatedDemoSubmit = async function (e, productId) {
  e.preventDefault();
  const p = getProduct(productId);
  if (!p) return;
  const btn = e.target.querySelector('button[type="submit"]');
  const d = {
    nama: (document.getElementById('gd-nama').value || '').trim(),
    instansi: (document.getElementById('gd-instansi').value || '').trim(),
    phone: (document.getElementById('gd-phone').value || '').trim(),
    email: (document.getElementById('gd-email').value || '').trim(),
    produk: p.name
  };
  if (btn) { btn.disabled = true; btn.textContent = 'Membuka akses demo...'; }

  // Simpan status unlock langsung agar pengalaman pengguna cepat & tidak terhambat jaringan
  saveUnlockedDemo(productId, d);

  // Kirim notifikasi lead ke email & log lokal secara non-blocking
  sendToEmail({
    _subject: `[Gated Demo Unlock] ${d.produk} — ${d.instansi}`,
    _replyto: d.email || CONFIG.email,
    'Jenis': 'Gated Live Demo Unlock',
    'Nama': d.nama,
    'Instansi': d.instansi,
    'WhatsApp': d.phone,
    'Email': d.email || '-',
    'Produk': d.produk
  }).catch(() => {});

  logLead({ type: 'Gated Demo', ...d, pesan: 'Membuka tautan Gated Live Demo' }).catch(() => {});

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'gated_demo_unlock', { product_id: productId, product_name: p.name });
  }

  renderGatedDemoModalContent(productId);
  showToast(`Akses Live Demo ${p.name} berhasil dibuka!`);

  // Segarkan tampilan halaman saat ini agar label tombol berubah menjadi Terbuka
  if (typeof render === 'function') render();
};

window.handleDemoSubmit = async function (e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const d = {
    nama: document.getElementById('demo-nama').value, instansi: document.getElementById('demo-instansi').value,
    email: document.getElementById('demo-email').value, phone: document.getElementById('demo-phone').value,
    produk: document.getElementById('demo-produk').value, pesan: document.getElementById('demo-pesan').value
  };
  btn.disabled = true; btn.textContent = 'Mengirim...';
  await sendToEmail({ _subject: `[Permintaan Demo] ${d.produk} — ${d.instansi}`, _replyto: d.email, 'Jenis': 'Permintaan Demo', 'Nama': d.nama, 'Instansi': d.instansi, 'Email': d.email, 'WhatsApp': d.phone, 'Produk': d.produk, 'Catatan': d.pesan || '-' });
  await logLead({ type: 'Demo', ...d });
  btn.textContent = 'Terkirim ✓';
  showToast('Permintaan demo terkirim');
  setTimeout(() => { closeDemoModal(); e.target.reset(); btn.disabled = false; btn.textContent = `Kirim ke Tim ABP (${CONFIG.email}) →`; }, 1200);
};

window.handleVendorSubmit = async function (e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const d = {
    nama: document.getElementById('v-nama').value, instansi: document.getElementById('v-perusahaan').value,
    email: document.getElementById('v-email').value, phone: document.getElementById('v-phone').value,
    produk: document.getElementById('v-produk').value, kategori: document.getElementById('v-kategori').value,
    pesan: document.getElementById('v-deskripsi').value
  };
  btn.disabled = true; btn.textContent = 'Mengirim...';
  await sendToEmail({ _subject: `[Pengajuan Vendor] ${d.produk} — ${d.instansi}`, _replyto: d.email, 'Jenis': 'Pengajuan Vendor', 'PIC': d.nama, 'Perusahaan': d.instansi, 'Email': d.email, 'WhatsApp': d.phone, 'Produk & URL': d.produk, 'Kategori': d.kategori, 'Deskripsi & Harga': d.pesan });
  await logLead({ type: 'Vendor', ...d });
  btn.textContent = 'Terkirim ✓';
  showToast('Pengajuan vendor terkirim');
  setTimeout(() => { closeVendorModal(); e.target.reset(); btn.disabled = false; btn.textContent = 'Kirim Pengajuan Vendor ke ABP →'; }, 1200);
};

/* ==========================================
 * ADMIN (lokal) — pesanan & pesan masuk di perangkat ini
 * Catatan: proteksi ini hanya di sisi klien, bukan keamanan sungguhan.
 * Sumber kebenaran pesanan adalah inbox email.
 * ========================================== */
async function renderAdminPage(container) {
  if (sessionStorage.getItem('abp_admin_auth') !== 'true') {
    container.innerHTML = `
      <section style="padding:60px 0;"><div class="wrap" style="max-width:440px;">
        <div class="checkout-card">
          <h2 style="font-size:22px;">Admin & Order Inbox</h2>
          <p style="font-size:13.5px; color:var(--ink-muted);">Masukkan passcode admin.</p>
          <form onsubmit="handleAdminLogin(event)">
            <div class="field"><label for="admin-passcode">Passcode</label><input type="password" id="admin-passcode" required></div>
            <p id="admin-error-msg" style="color:var(--danger); font-size:13px; display:none; margin:0;">Passcode salah.</p>
            <button class="btn btn-dark full-width" type="submit">Masuk</button>
          </form>
        </div>
      </div></section>`;
    return;
  }

  try {
    const res = await fetch('/api/leads');
    leadsData = res.ok ? await res.json() : [];
  } catch { leadsData = []; }
  if (!leadsData.length) leadsData = JSON.parse(localStorage.getItem('abp_leads_backup') || '[]');
  const orders = getOrders();

  container.innerHTML = `
    <section style="padding:40px 0 80px;"><div class="wrap">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <h2>Pesanan & Pesan Masuk</h2>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-outline btn-sm" onclick="exportLeadsToCSV()">Unduh CSV</button>
          <button class="btn btn-sm" style="background:var(--danger); color:#fff;" onclick="sessionStorage.removeItem('abp_admin_auth'); handleRouting();">Keluar</button>
        </div>
      </div>
      <p style="font-size:13.5px; color:var(--ink-muted);">Data di bawah tersimpan di perangkat ini / server lokal. Semua pesanan & pesan juga dikirim ke <strong>${CONFIG.email}</strong>.</p>

      <h3 style="margin-top:24px;">Pesanan (${orders.length})</h3>
      <div class="admin-table-wrap"><table class="lead-table">
        <thead><tr><th>No. Pesanan</th><th>Pemesan</th><th>Produk</th><th>Total</th><th>Pembayaran</th><th></th></tr></thead>
        <tbody>${orders.length ? orders.map(o => `
          <tr><td class="mono">${o.orderNo}<br><small>${new Date(o.createdAt).toLocaleString('id-ID')}</small></td>
          <td><strong>${escapeHtml(o.customer.instansi)}</strong><br><small>${escapeHtml(o.customer.nama)} · ${escapeHtml(o.customer.email)}</small></td>
          <td>${o.items.map(i => escapeHtml(i.name)).join(', ')}</td>
          <td class="mono"><strong>${rupiah(o.totals.total)}</strong></td>
          <td>${paymentLabel(o.payment)}</td>
          <td><a class="btn btn-outline btn-xs" href="#invoice/${encodeURIComponent(o.orderNo)}">Invoice</a></td></tr>`).join('') : '<tr><td colspan="6" style="text-align:center; color:var(--ink-muted);">Belum ada pesanan.</td></tr>'}
        </tbody></table></div>

      <h3 style="margin-top:28px;">Pesan & Lead (${leadsData.length})</h3>
      <div class="admin-table-wrap"><table class="lead-table">
        <thead><tr><th>Waktu</th><th>Nama & Instansi</th><th>Kontak</th><th>Jenis / Produk</th><th>Pesan</th></tr></thead>
        <tbody>${leadsData.length ? leadsData.map(l => `
          <tr><td style="white-space:nowrap; font-size:12.5px;">${escapeHtml(l.timestamp || '-')}</td>
          <td><strong>${escapeHtml(l.nama || '-')}</strong><br><small>${escapeHtml(l.instansi || l.firm || '-')}</small></td>
          <td>${escapeHtml(l.email || '-')}<br><small>${escapeHtml(l.phone || '-')}</small></td>
          <td><span class="lead-tag ${l.type === 'Pesanan' ? 'tag-order' : l.type === 'Demo' ? 'tag-demo' : 'tag-contact'}">${escapeHtml(l.type || 'Pesan')}</span><br><small>${escapeHtml(l.produk || '-')}</small></td>
          <td style="max-width:280px;">${escapeHtml(l.pesan || '-')}</td></tr>`).join('') : '<tr><td colspan="5" style="text-align:center; color:var(--ink-muted);">Belum ada pesan.</td></tr>'}
        </tbody></table></div>
    </div></section>`;
}

window.handleAdminLogin = function (e) {
  e.preventDefault();
  const code = document.getElementById('admin-passcode').value.trim();
  if (CONFIG.adminPasscodes.includes(code)) {
    sessionStorage.setItem('abp_admin_auth', 'true');
    renderAdminPage(document.getElementById('app-view'));
  } else {
    document.getElementById('admin-error-msg').style.display = 'block';
  }
};

window.exportLeadsToCSV = function () {
  const orders = getOrders();
  const rows = [['Tipe', 'Waktu', 'Nama', 'Instansi', 'Email', 'Telepon', 'Produk', 'Keterangan']];
  orders.forEach(o => rows.push(['Pesanan', o.createdAt, o.customer.nama, o.customer.instansi, o.customer.email, o.customer.phone, o.items.map(i => i.name).join('; '), `${o.orderNo} ${rupiah(o.totals.total)}`]));
  leadsData.forEach(l => rows.push([l.type || '', l.timestamp || '', l.nama || '', l.instansi || '', l.email || '', l.phone || '', l.produk || '', l.pesan || '']));
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `ABP_Marketplace_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
};
