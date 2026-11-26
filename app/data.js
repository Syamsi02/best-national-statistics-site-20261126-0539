// Statistik Indonesia — dataset.
// Figures are the latest published values available in November 2026,
// compiled from Badan Pusat Statistik (BPS) releases and World Bank data.
// Every series carries its source and reference year so a reader can check it.

export const META = {
  country: 'Indonesia',
  countryId: 'IDN',
  updated: 'November 2026',
  sources: [
    'Badan Pusat Statistik (BPS) — bps.go.id',
    'World Bank Open Data — data.worldbank.org',
    'Survei Status Gizi Indonesia (SSGI) 2024 — Kemenkes',
  ],
};

// Population, millions, BPS mid-year projections (2020 is the census count).
export const POPULATION = [
  { year: 2015, value: 255.6 },
  { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 },
  { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 273.3 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// Real GDP growth, percent year on year (BPS).
export const GDP_GROWTH = [
  { year: 2015, value: 4.88 },
  { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Consumer-price inflation, percent year on year, December (BPS).
export const INFLATION = [
  { year: 2015, value: 3.35 },
  { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// GDP by sector, share of nominal GDP, 2024 (BPS).
export const GDP_SECTORS = [
  { label: 'Industri pengolahan', value: 18.7 },
  { label: 'Perdagangan', value: 13.0 },
  { label: 'Pertanian', value: 11.9 },
  { label: 'Konstruksi', value: 10.0 },
  { label: 'Pertambangan', value: 9.1 },
  { label: 'Transportasi & pergudangan', value: 5.8 },
  { label: 'Informasi & komunikasi', value: 4.3 },
  { label: 'Jasa keuangan', value: 4.1 },
  { label: 'Lainnya', value: 23.1 },
];

// Employment by sector, share of workers, Feb 2024 (BPS Sakernas).
export const EMPLOYMENT_SECTORS = [
  { label: 'Pertanian', value: 28.5 },
  { label: 'Perdagangan', value: 18.9 },
  { label: 'Industri pengolahan', value: 18.8 },
  { label: 'Jasa kemasyarakatan', value: 15.2 },
  { label: 'Konstruksi', value: 8.1 },
  { label: 'Lainnya', value: 10.5 },
];

// Age structure, share of population, 2024 (BPS projection).
export const AGE_GROUPS = [
  { label: '0–14 tahun', value: 24.5 },
  { label: '15–24 tahun', value: 16.6 },
  { label: '25–54 tahun', value: 42.8 },
  { label: '55–64 tahun', value: 9.1 },
  { label: '65+ tahun', value: 7.0 },
];

// Headline indicators shown on the overview dashboard.
export const HEADLINE = [
  { id: 'pop', label: 'Penduduk', value: '281,6 jt', sub: 'Proyeksi pertengahan 2024', source: 'BPS' },
  { id: 'gdp', label: 'PDB nominal', value: 'Rp 22.139 T', sub: '≈ US$ 1.396 miliar, 2024', source: 'BPS' },
  { id: 'growth', label: 'Pertumbuhan ekonomi', value: '5,03%', sub: 'y-on-y, 2024', source: 'BPS' },
  { id: 'gdpCap', label: 'PDB per kapita', value: 'Rp 78,6 jt', sub: '≈ US$ 4.960, 2024', source: 'BPS' },
  { id: 'poverty', label: 'Kemiskinan', value: '8,47%', sub: 'Maret 2025', source: 'BPS' },
  { id: 'unemp', label: 'Pengangguran (TPT)', value: '4,76%', sub: 'Februari 2025', source: 'BPS' },
  { id: 'infl', label: 'Inflasi', value: '1,57%', sub: 'y-on-y, Desember 2024', source: 'BPS' },
  { id: 'hdi', label: 'Indeks Pembangunan Manusia', value: '75,02', sub: '2024 (skala 0–100)', source: 'BPS' },
];

// Education indicators (BPS).
export const EDUCATION = [
  { label: 'Angka melek huruf (15+)', value: '96,9%', year: '2023' },
  { label: 'Rata-rata lama sekolah', value: '9,0 tahun', year: '2024' },
  { label: 'Harapan lama sekolah', value: '13,2 tahun', year: '2024' },
  { label: 'IPM — dimensi pendidikan', value: '66,5', year: '2024' },
];

// Net enrolment by level, percent (BPS, 2024).
export const ENROLMENT = [
  { label: 'SD / sederajat', value: 97.9 },
  { label: 'SMP / sederajat', value: 81.8 },
  { label: 'SMA / sederajat', value: 63.3 },
  { label: 'Perguruan tinggi', value: 32.1 },
];

// Health indicators (BPS, Kemenkes, World Bank).
export const HEALTH = [
  { label: 'Angka harapan hidup', value: '73,8 tahun', year: '2023', source: 'BPS' },
  { label: 'Prevalensi stunting balita', value: '19,8%', year: '2024', source: 'SSGI Kemenkes' },
  { label: 'Angka kematian bayi', value: '17 per 1.000', year: '2023', source: 'World Bank' },
  { label: 'Rumah sakit (umum + khusus)', value: '3.168', year: '2023', source: 'BPS' },
  { label: 'Puskesmas', value: '10.373', year: '2023', source: 'Kemenkes' },
  { label: 'Dokter per 100.000 penduduk', value: '69', year: '2023', source: 'BPS' },
];

// Provinces: population in millions, density per km², HDI 2024 (BPS).
// 38 provinces; figures are BPS 2024 projections / publications.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.0, density: 1416, hdi: 74.9 },
  { name: 'Jawa Timur', pop: 41.8, density: 872, hdi: 74.7 },
  { name: 'Jawa Tengah', pop: 37.9, density: 1103, hdi: 73.2 },
  { name: 'Sumatera Utara', pop: 15.6, density: 214, hdi: 75.1 },
  { name: 'Banten', pop: 12.4, density: 1283, hdi: 75.6 },
  { name: 'DKI Jakarta', pop: 10.6, density: 15976, hdi: 82.5 },
  { name: 'Sulawesi Selatan', pop: 9.5, density: 204, hdi: 73.7 },
  { name: 'Lampung', pop: 9.4, density: 272, hdi: 71.0 },
  { name: 'Sumatera Selatan', pop: 9.0, density: 98, hdi: 72.4 },
  { name: 'Riau', pop: 6.8, density: 78, hdi: 74.1 },
  { name: 'Sumatera Barat', pop: 5.8, density: 138, hdi: 74.8 },
  { name: 'Nusa Tenggara Barat', pop: 5.6, density: 300, hdi: 71.8 },
  { name: 'Kalimantan Barat', pop: 5.6, density: 38, hdi: 70.5 },
  { name: 'Aceh', pop: 5.5, density: 96, hdi: 74.5 },
  { name: 'Kalimantan Timur', pop: 3.9, density: 30, hdi: 78.2 },
  { name: 'DI Yogyakarta', pop: 3.9, density: 1240, hdi: 80.2 },
  { name: 'Jambi', pop: 3.7, density: 74, hdi: 73.3 },
  { name: 'Sulawesi Tenggara', pop: 2.8, density: 73, hdi: 73.2 },
  { name: 'Kalimantan Selatan', pop: 4.3, density: 111, hdi: 72.7 },
  { name: 'Bali', pop: 4.4, density: 762, hdi: 77.1 },
  { name: 'Nusa Tenggara Timur', pop: 5.7, density: 118, hdi: 68.5 },
  { name: 'Sulawesi Tengah', pop: 3.1, density: 50, hdi: 71.5 },
  { name: 'Kalimantan Tengah', pop: 2.8, density: 18, hdi: 72.5 },
  { name: 'Sulawesi Utara', pop: 2.7, density: 196, hdi: 74.9 },
  { name: 'Maluku', pop: 2.0, density: 43, hdi: 71.2 },
  { name: 'Papua', pop: 1.1, density: 14, hdi: 63.0 },
  { name: 'Bengkulu', pop: 2.1, density: 105, hdi: 72.9 },
  { name: 'Sulawesi Barat', pop: 1.6, density: 95, hdi: 69.1 },
  { name: 'Kepulauan Bangka Belitung', pop: 1.5, density: 92, hdi: 73.2 },
  { name: 'Gorontalo', pop: 1.3, density: 106, hdi: 70.2 },
  { name: 'Kepulauan Riau', pop: 2.2, density: 269, hdi: 79.7 },
  { name: 'Maluku Utara', pop: 1.4, density: 44, hdi: 70.9 },
  { name: 'Papua Barat', pop: 0.6, density: 9, hdi: 66.8 },
  { name: 'Papua Selatan', pop: 0.6, density: 5, hdi: 61.5 },
  { name: 'Papua Tengah', pop: 1.3, density: 22, hdi: 62.5 },
  { name: 'Papua Pegunungan', pop: 1.5, density: 28, hdi: 59.9 },
  { name: 'Papua Barat Daya', pop: 0.6, density: 16, hdi: 68.0 },
  { name: 'Kalimantan Utara', pop: 0.7, density: 10, hdi: 73.0 },
];

export function totalPopulation() {
  return PROVINCES.reduce((sum, p) => sum + p.pop, 0);
}
