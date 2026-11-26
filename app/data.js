// Data Statistik Indonesia — angka resmi Badan Pusat Statistik (BPS).
// Setiap deret mencantumkan sumber dan periode di halaman yang memakainya.
// Tahun yang dipakai adalah tahun data, bukan tahun publikasi.
//
// KOREKSI PENTING — Struktur PDB 2024: pangsa 17 lapangan usaha di bawah ini
// memakai BPS, Berita Resmi Statistik No. 17/02/Th. XXVIII, 5 Februari 2025
// (Tabel 1). Ke-17 sektor berjumlah 95,70% dari PDB; sisanya adalah Pajak
// Dikurang Subsidi atas Produk (4,30%). Informasi dan Komunikasi pangsanya
// 4,34% — angka 7,45% BUKAN pangsa, melainkan laju pertumbuhan y-on-y
// Infokom pada Triwulan IV-2024 (lihat INFOKOM_GROWTH_Q4_2024).

export const META = {
  country: "Indonesia",
  publisher: "Badan Pusat Statistik (BPS)",
  updated: "November 2026",
  note: "Angka 2025 adalah angka resmi terbaru yang dirilis BPS sampai November 2026.",
};

// Jumlah penduduk pertengahan tahun, juta jiwa (BPS, Proyeksi Penduduk
// dan Sensus Penduduk; 2025: 284,44 juta; 2024: 281,60 juta).
export const POPULATION = [
  { year: 2015, value: 255.59 },
  { year: 2016, value: 258.5 },
  { year: 2017, value: 261.36 },
  { year: 2018, value: 264.16 },
  { year: 2019, value: 266.91 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.68 },
  { year: 2022, value: 275.77 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
  { year: 2025, value: 284.44 },
];

// Laju pertumbuhan penduduk, persen per tahun (BPS).
export const POP_GROWTH = [
  { year: 2020, value: 0.79 },
  { year: 2021, value: 0.92 },
  { year: 2022, value: 1.13 },
  { year: 2023, value: 1.06 },
  { year: 2024, value: 1.04 },
  { year: 2025, value: 1.01 },
];

// Lima provinsi berpenduduk terbanyak, pertengahan 2024, juta jiwa (BPS).
export const TOP_PROVINCES = [
  { name: "Jawa Barat", value: 50.35, share: 17.9 },
  { name: "Jawa Timur", value: 41.81, share: 14.8 },
  { name: "Jawa Tengah", value: 37.89, share: 13.5 },
  { name: "Sumatera Utara", value: 15.59, share: 5.5 },
  { name: "Banten", value: 12.43, share: 4.4 },
];

// Pertumbuhan ekonomi (PDB) tahunan, persen y-on-y (BPS, Berita Resmi Statistik).
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.69 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// PDB atas dasar harga berlaku, triliun rupiah (BPS).
export const GDP_NOMINAL = [
  { year: 2022, value: 19588.4 },
  { year: 2023, value: 20892.4 },
  { year: 2024, value: 22139.0 },
  { year: 2025, value: 23821.1 },
];

// PDB per kapita, juta rupiah per tahun (BPS).
export const GDP_PER_CAPITA = [
  { year: 2022, value: 71.0 },
  { year: 2023, value: 75.0 },
  { year: 2024, value: 78.6 },
  { year: 2025, value: 83.7 },
];

// Struktur PDB 2024 menurut lapangan usaha, persen terhadap PDB total
// (BPS, BRS No. 17/02/Th. XXVIII, 5 Februari 2025, Tabel 1; ADHB).
// Ke-17 sektor berjumlah 95,70%; sisanya Pajak Dikurang Subsidi atas
// Produk 4,30% (Rp952,2 triliun). PDB total 2024: Rp22.139,0 triliun.
export const GDP_STRUCTURE = [
  { code: "C", name: "Industri Pengolahan", value: 18.98, adhb: 4202.9 },
  { code: "G", short: "Perdagangan", name: "Perdagangan Besar dan Eceran, Reparasi Mobil dan Sepeda Motor", value: 13.07, adhb: 2892.7 },
  { code: "A", short: "Pertanian", name: "Pertanian, Kehutanan, dan Perikanan", value: 12.61, adhb: 2791.4 },
  { code: "F", name: "Konstruksi", value: 10.09, adhb: 2233.5 },
  { code: "B", short: "Pertambangan", name: "Pertambangan dan Penggalian", value: 9.15, adhb: 2026.6 },
  { code: "H", short: "Transportasi", name: "Transportasi dan Pergudangan", value: 6.13, adhb: 1358.1 },
  { code: "J", short: "Infokom", name: "Informasi dan Komunikasi", value: 4.34, adhb: 960.0 },
  { code: "K", short: "Jasa Keuangan", name: "Jasa Keuangan dan Asuransi", value: 4.17, adhb: 922.8 },
  { code: "O", short: "Administrasi Pemerintahan", name: "Administrasi Pemerintahan, Pertahanan dan Jaminan Sosial Wajib", value: 3.04, adhb: 673.7 },
  { code: "P", name: "Jasa Pendidikan", value: 2.81, adhb: 621.4 },
  { code: "I", short: "Akomodasi & Makan Minum", name: "Penyediaan Akomodasi dan Makan Minum", value: 2.64, adhb: 584.5 },
  { code: "L", name: "Real Estat", value: 2.35, adhb: 520.7 },
  { code: "R,S,T,U", name: "Jasa Lainnya", value: 2.05, adhb: 454.3 },
  { code: "M,N", name: "Jasa Perusahaan", value: 1.92, adhb: 424.2 },
  { code: "Q", short: "Jasa Kesehatan", name: "Jasa Kesehatan dan Kegiatan Sosial", value: 1.26, adhb: 278.2 },
  { code: "D", short: "Listrik dan Gas", name: "Pengadaan Listrik dan Gas", value: 1.03, adhb: 227.5 },
  { code: "E", short: "Air, Sampah & Daur Ulang", name: "Pengadaan Air, Pengelolaan Sampah, Limbah dan Daur Ulang", value: 0.06, adhb: 14.3 },
];

// Laju pertumbuhan y-on-y Informasi dan Komunikasi, Triwulan IV-2024.
// INI BUKAN PANGSA STRUKTUR — pangsa Infokom adalah 4,34% (lihat di atas).
// Disimpan di sini supaya halaman Ekonomi bisa menjelaskan perbedaannya.
export const INFOKOM_GROWTH_Q4_2024 = 7.45;

// Kontribusi menurut pengeluaran, 2024, persen dari PDB (BPS, BRS 5 Feb 2025).
export const GDP_EXPENDITURE = [
  { name: "Konsumsi rumah tangga", value: 54.04 },
  { name: "Investasi (PMTB)", value: 29.15 },
  { name: "Ekspor barang dan jasa", value: 22.18 },
  { name: "Konsumsi pemerintah", value: 8.02 },
  { name: "Konsumsi LNPRT", value: 1.2 },
];

// Inflasi tahun kalender (Desember y-on-y), persen (BPS).
export const INFLATION = [
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
  { year: 2025, value: 2.92 },
];

// Tingkat Pengangguran Terbuka (TPT) Agustus, persen (BPS, Sakernas).
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
  { year: 2025, value: 4.85 },
  { year: 2026, value: 4.75 },
];

// Jumlah penganggur, juta orang, Agustus (BPS).
export const UNEMPLOYED_COUNT = [
  { year: 2020, value: 9.77 },
  { year: 2021, value: 9.1 },
  { year: 2022, value: 8.42 },
  { year: 2023, value: 7.86 },
  { year: 2024, value: 7.47 },
  { year: 2025, value: 7.46 },
  { year: 2026, value: 7.38 },
];

// Perbandingan Februari vs Agustus (BPS, Sakernas).
export const FEB_AUG = [
  { period: "Feb 2024", tpt: 4.82, count: 7.2 },
  { period: "Agu 2024", tpt: 4.91, count: 7.47 },
  { period: "Agu 2025", tpt: 4.85, count: 7.46 },
  { period: "Agu 2026", tpt: 4.75, count: 7.38 },
];

// Persentase penduduk miskin, persen (BPS, Susenas; Maret dan September).
export const POVERTY = [
  { label: "Mar 2023", value: 9.36, people: 25.9 },
  { label: "Mar 2024", value: 9.03, people: 25.22 },
  { label: "Sep 2024", value: 8.57, people: 24.06 },
  { label: "Sep 2025", value: 8.25, people: 23.36 },
];

// Indikator kesejahteraan lain (BPS).
export const WELFARE = {
  giniMar2024: 0.379,
  giniMar2023: 0.388,
  extremePoverty2024: 0.83,
  extremePoverty2023: 1.12,
  ipm2024: 75.02,
  ipm2025: 75.9,
  ipm2023: 74.39,
  workingAgeAug2024: 215.37,
  density2023: 147,
  avgWageAug2026: 3.42,
};

// Kartu angka utama di Beranda (nilai, satuan, label, perubahan, sumber).
export const HEADLINES = [
  { id: "pop", value: "281,6 jt", label: "Penduduk", sub: "pertengahan 2024", delta: "+1,04% dari 2023", page: "penduduk" },
  { id: "gdp", value: "Rp22.139 T", label: "PDB harga berlaku", sub: "tahun 2024", delta: "tumbuh 5,03%", page: "ekonomi" },
  { id: "inf", value: "1,57%", label: "Inflasi 2024", sub: "Desember y-on-y", delta: "sasaran BI 2,5% ±1%", page: "harga" },
  { id: "tpt", value: "4,91%", label: "Pengangguran (TPT)", sub: "Agustus 2024", delta: "7,47 jt orang", page: "kerja" },
  { id: "pov", value: "8,57%", label: "Penduduk miskin", sub: "September 2024", delta: "24,06 jt orang", page: "miskin" },
  { id: "ipm", value: "75,02", label: "Indeks Pembangunan Manusia", sub: "tahun 2024", delta: "naik dari 74,39 (2023)", page: "miskin" },
];
