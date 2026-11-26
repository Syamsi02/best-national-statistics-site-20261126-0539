// Pages and the hash router. Every page is reachable from the top nav,
// every control on a page does something, and every figure names its source.

import {
  META, POPULATION, GDP_GROWTH, INFLATION, GDP_SECTORS, EMPLOYMENT_SECTORS,
  AGE_GROUPS, HEADLINE, EDUCATION, ENROLMENT, HEALTH, PROVINCES, totalPopulation,
} from './data.js';
import { lineChart, barChart, donutChart, rankBars } from './charts.js';

const app = document.getElementById('app');

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

function section(title, sub) {
  const s = el('section', 'card');
  s.appendChild(el('h2', null, title));
  if (sub) s.appendChild(el('p', 'muted', sub));
  return s;
}

function sourceNote(text) {
  return el('p', 'source', `Sumber: ${text}`);
}

function kpiCard(item) {
  const c = el('article', 'kpi');
  c.appendChild(el('div', 'kpi-label', item.label));
  c.appendChild(el('div', 'kpi-value', item.value));
  c.appendChild(el('div', 'kpi-sub', `${item.sub} · ${item.source}`));
  return c;
}

// A year-range toggle shared by the time-series charts.
function rangeToggle(onChange) {
  const wrap = el('div', 'toggle');
  const ranges = [['2015–2019', 2015, 2019], ['2020–2024', 2020, 2024], ['Semua', 2015, 2024]];
  ranges.forEach(([label, from, to], i) => {
    const b = el('button', i === 2 ? 'active' : null, label);
    b.type = 'button';
    b.addEventListener('click', () => {
      wrap.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      onChange(from, to);
    });
    wrap.appendChild(b);
  });
  return wrap;
}

function sliceYears(series, from, to) {
  return series.filter((d) => d.year >= from && d.year <= to);
}

// ---- Pages ----

function pageOverview() {
  const root = el('div', 'page');
  const hero = el('div', 'hero');
  hero.appendChild(el('h1', null, 'Statistik Indonesia'));
  hero.appendChild(el('p', 'hero-sub',
    'Penduduk, ekonomi, pendidikan, dan kesehatan Indonesia dalam satu tempat — ' +
    'angka resmi terbaru, grafik yang bisa dijelajahi, dan tabel provinsi yang bisa dicari.'));
  const heroMeta = el('p', 'hero-meta', `Terakhir diperbarui: ${META.updated} · ${totalPopulation().toFixed(1).replace('.', ',')} juta penduduk di 38 provinsi`);
  hero.appendChild(heroMeta);
  root.appendChild(hero);

  const grid = el('div', 'kpi-grid');
  for (const item of HEADLINE) grid.appendChild(kpiCard(item));
  root.appendChild(grid);

  const pop = section('Penduduk 2015–2024', 'Jumlah penduduk Indonesia naik dari 255,6 juta (2015) menjadi 281,6 juta (2024).');
  const popBox = el('div', 'chart-box');
  const drawPop = (from, to) => {
    popBox.replaceChildren(lineChart(sliceYears(POPULATION, from, to), { label: 'Penduduk Indonesia per tahun' }));
  };
  drawPop(2015, 2024);
  pop.appendChild(rangeToggle(drawPop));
  pop.appendChild(popBox);
  pop.appendChild(sourceNote('BPS — proyeksi penduduk pertengahan tahun; 2020 adalah hasil Sensus Penduduk.'));
  root.appendChild(pop);

  const gdp = section('Pertumbuhan ekonomi', 'Pertumbuhan PDB riil, persen year-on-year. Kontraksi 2020 adalah dampak pandemi COVID-19.');
  const gdpBox = el('div', 'chart-box');
  const drawGdp = (from, to) => {
    gdpBox.replaceChildren(barChart(sliceYears(GDP_GROWTH, from, to), { label: 'Pertumbuhan PDB per tahun' }));
  };
  drawGdp(2015, 2024);
  gdp.appendChild(rangeToggle(drawGdp));
  gdp.appendChild(gdpBox);
  gdp.appendChild(sourceNote('BPS — Berita Resmi Statistik.'));
  root.appendChild(gdp);

  const two = el('div', 'two-col');
  const sectors = section('PDB menurut lapangan usaha, 2024', 'Industri pengolahan tetap menjadi penyumbang terbesar.');
  sectors.appendChild(donutChart(GDP_SECTORS, { label: 'PDB menurut sektor 2024', center: '100%', centerSub: 'persen PDB' }));
  sectors.appendChild(sourceNote('BPS.'));
  const employ = section('Pekerja menurut sektor, 2024', 'Pertanian masih menyerap pekerja terbanyak.');
  employ.appendChild(donutChart(EMPLOYMENT_SECTORS, { label: 'Pekerja menurut sektor 2024', center: '100%', centerSub: 'persen pekerja' }));
  employ.appendChild(sourceNote('BPS — Sakernas Februari 2024.'));
  two.append(sectors, employ);
  root.appendChild(two);

  const nav = section('Jelajahi statistik', 'Pilih topik untuk melihat data lengkap, grafik, dan tabelnya.');
  const links = el('div', 'topic-links');
  for (const [hash, label, desc] of [
    ['#/population', 'Penduduk', 'Tren, struktur umur, dan provinsi'],
    ['#/economy', 'Ekonomi', 'PDB, inflasi, kemiskinan, pengangguran'],
    ['#/education', 'Pendidikan', 'Melek huruf, lama sekolah, partisipasi'],
    ['#/health', 'Kesehatan', 'Harapan hidup, stunting, fasilitas'],
    ['#/regions', 'Provinsi', 'Tabel 38 provinsi yang bisa dicari'],
  ]) {
    const a = el('a', 'topic-link', '');
    a.href = hash;
    a.appendChild(el('strong', null, label));
    a.appendChild(el('span', null, desc));
    links.appendChild(a);
  }
  nav.appendChild(links);
  root.appendChild(nav);
  return root;
}

function pagePopulation() {
  const root = el('div', 'page');
  root.appendChild(el('h1', null, 'Penduduk'));
  root.appendChild(el('p', 'lede', 'Indonesia adalah negara berpenduduk terbesar keempat di dunia. Pertumbuhan penduduk melambat, dan penduduk usia kerja mendominasi.'));

  const pop = section('Jumlah penduduk 2015–2024', 'Juta jiwa, proyeksi pertengahan tahun BPS.');
  const box = el('div', 'chart-box');
  const draw = (from, to) => box.replaceChildren(lineChart(sliceYears(POPULATION, from, to), { label: 'Penduduk per tahun' }));
  draw(2015, 2024);
  pop.appendChild(rangeToggle(draw));
  pop.appendChild(box);
  pop.appendChild(sourceNote('BPS.'));
  root.appendChild(pop);

  const two = el('div', 'two-col');
  const age = section('Struktur umur, 2024', 'Bonus demografi: hampir 60% penduduk berusia 15–54 tahun.');
  age.appendChild(donutChart(AGE_GROUPS, { label: 'Struktur umur 2024', center: '100%', centerSub: 'persen penduduk' }));
  age.appendChild(sourceNote('BPS — proyeksi penduduk 2024.'));
  const top = section('Provinsi terpadat, 2024', 'Tiga provinsi di Jawa menampung lebih dari 45% penduduk Indonesia.');
  top.appendChild(rankBars(
    [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8).map((p) => ({ label: p.name, value: p.pop })),
    { format: (v) => `${v.toLocaleString('id-ID')} jt` },
  ));
  top.appendChild(sourceNote('BPS — proyeksi penduduk 2024.'));
  two.append(age, top);
  root.appendChild(two);
  return root;
}

function pageEconomy() {
  const root = el('div', 'page');
  root.appendChild(el('h1', null, 'Ekonomi'));
  root.appendChild(el('p', 'lede', 'PDB nominal 2024 mencapai Rp 22.139 triliun dengan pertumbuhan 5,03%. Inflasi terkendali di 1,57% dan kemiskinan turun ke 8,47%.'));

  const gdp = section('Pertumbuhan PDB riil', 'Persen year-on-year, 2015–2024.');
  const gdpBox = el('div', 'chart-box');
  const drawGdp = (from, to) => gdpBox.replaceChildren(barChart(sliceYears(GDP_GROWTH, from, to), { label: 'Pertumbuhan PDB' }));
  drawGdp(2015, 2024);
  gdp.appendChild(rangeToggle(drawGdp));
  gdp.appendChild(gdpBox);
  gdp.appendChild(sourceNote('BPS.'));
  root.appendChild(gdp);

  const inf = section('Inflasi (IHK)', 'Persen year-on-year per Desember. Lonjakan 2022 mengikuti penyesuaian harga BBM bersubsidi.');
  const infBox = el('div', 'chart-box');
  const drawInf = (from, to) => infBox.replaceChildren(lineChart(sliceYears(INFLATION, from, to), { label: 'Inflasi per tahun' }));
  drawInf(2015, 2024);
  inf.appendChild(rangeToggle(drawInf));
  inf.appendChild(infBox);
  inf.appendChild(sourceNote('BPS.'));
  root.appendChild(inf);

  const two = el('div', 'two-col');
  const sectors = section('PDB menurut lapangan usaha, 2024', null);
  sectors.appendChild(donutChart(GDP_SECTORS, { label: 'PDB menurut sektor', center: '100%', centerSub: 'persen PDB' }));
  sectors.appendChild(sourceNote('BPS.'));
  const table = section('Indikator utama', 'Angka terbaru yang dirilis BPS.');
  const rows = [
    ['PDB nominal 2024', 'Rp 22.139 triliun'],
    ['PDB per kapita 2024', 'Rp 78,6 juta (≈ US$ 4.960)'],
    ['Tingkat pengangguran', '4,76% (Feb 2025)'],
    ['Tingkat kemiskinan', '8,47% (Mar 2025)'],
    ['Gini ratio', '0,381 (Mar 2025)'],
    ['Investasi (PMTB) 2024', 'tumbuh 4,61%'],
  ];
  const tb = el('table', 'data-table');
  tb.innerHTML = '<thead><tr><th>Indikator</th><th>Nilai</th></tr></thead>';
  const tbody = document.createElement('tbody');
  for (const [k, v] of rows) {
    const tr = document.createElement('tr');
    tr.append(el('td', null, k), el('td', null, v));
    tbody.appendChild(tr);
  }
  tb.appendChild(tbody);
  table.appendChild(tb);
  table.appendChild(sourceNote('BPS.'));
  two.append(sectors, table);
  root.appendChild(two);
  return root;
}

function pageEducation() {
  const root = el('div', 'page');
  root.appendChild(el('h1', null, 'Pendidikan'));
  root.appendChild(el('p', 'lede', 'Melek huruf penduduk usia 15+ mencapai 96,9% dan rata-rata lama sekolah 9,0 tahun. Tantangan terbesar ada di jenjang SMA ke atas.'));

  const grid = el('div', 'kpi-grid');
  for (const item of EDUCATION) {
    grid.appendChild(kpiCard({ label: item.label, value: item.value, sub: item.year, source: 'BPS' }));
  }
  root.appendChild(grid);

  const enr = section('Angka partisipasi murni menurut jenjang, 2024', 'Persen penduduk usia sekolah yang bersekolah di jenjang tersebut.');
  enr.appendChild(rankBars(ENROLMENT.map((d) => ({ label: d.label, value: d.value })), { format: (v) => `${v.toLocaleString('id-ID')}%` }));
  enr.appendChild(sourceNote('BPS.'));
  root.appendChild(enr);
  return root;
}

function pageHealth() {
  const root = el('div', 'page');
  root.appendChild(el('h1', null, 'Kesehatan'));
  root.appendChild(el('p', 'lede', 'Angka harapan hidup 73,8 tahun. Prevalensi stunting balita turun ke 19,8% pada 2024, masih di atas target 14% tahun 2024.'));

  const grid = el('div', 'kpi-grid');
  for (const item of HEALTH) {
    grid.appendChild(kpiCard({ label: item.label, value: item.value, sub: item.year, source: item.source }));
  }
  root.appendChild(grid);

  const note = section('Catatan', 'Stunting diukur melalui Survei Status Gizi Indonesia (SSGI) oleh Kementerian Kesehatan. ' +
    'Angka kematian bayi adalah estimasi Bank Dunia. Jumlah fasilitas kesehatan mencakup rumah sakit umum dan khusus.');
  note.appendChild(sourceNote('BPS, Kemenkes, World Bank.'));
  root.appendChild(note);
  return root;
}

function pageRegions() {
  const root = el('div', 'page');
  root.appendChild(el('h1', null, 'Provinsi'));
  root.appendChild(el('p', 'lede', 'Seluruh 38 provinsi. Ketik untuk mencari, lalu pilih urutan pada menu di samping kotak pencarian.'));

  const card = section('Tabel provinsi', `Penduduk dalam juta jiwa, kepadatan per km², dan IPM 2024. Total penduduk dari tabel ini: ${totalPopulation().toFixed(1).replace('.', ',')} juta.`);
  const controls = el('div', 'controls');
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Cari provinsi…';
  search.setAttribute('aria-label', 'Cari provinsi');
  const sortSel = document.createElement('select');
  sortSel.setAttribute('aria-label', 'Urutkan berdasarkan');
  for (const [v, label] of [['pop', 'Penduduk (terbesar)'], ['name', 'Nama (A–Z)'], ['density', 'Kepadatan (tertinggi)'], ['hdi', 'IPM (tertinggi)']]) {
    const o = document.createElement('option');
    o.value = v;
    o.textContent = label;
    sortSel.appendChild(o);
  }
  controls.append(search, sortSel);
  card.appendChild(controls);

  const tb = el('table', 'data-table');
  tb.innerHTML = '<thead><tr><th>Provinsi</th><th>Penduduk (jt)</th><th>Kepadatan (/km²)</th><th>IPM 2024</th></tr></thead>';
  const tbody = document.createElement('tbody');
  tb.appendChild(tbody);
  const render = () => {
    const q = search.value.trim().toLowerCase();
    const rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
    const key = sortSel.value;
    rows.sort((a, b) => (key === 'name' ? a.name.localeCompare(b.name, 'id') : b[key] - a[key]));
    tbody.replaceChildren();
    for (const p of rows) {
      const tr = document.createElement('tr');
      tr.append(
        el('td', null, p.name),
        el('td', 'num', p.pop.toLocaleString('id-ID')),
        el('td', 'num', p.density.toLocaleString('id-ID')),
        el('td', 'num', p.hdi.toLocaleString('id-ID')),
      );
      tbody.appendChild(tr);
    }
    if (rows.length === 0) {
      const tr = document.createElement('tr');
      const td = el('td', null, 'Tidak ada provinsi yang cocok dengan pencarian.');
      td.colSpan = 4;
      tr.appendChild(td);
      tbody.appendChild(tr);
    }
    count.textContent = `${rows.length} dari 38 provinsi`;
  };
  const count = el('p', 'muted');
  search.addEventListener('input', render);
  sortSel.addEventListener('change', render);
  card.appendChild(tb);
  card.appendChild(count);
  card.appendChild(sourceNote('BPS — proyeksi penduduk dan IPM 2024; angka provinsi dibulatkan ke satu desimal.'));
  render();
  root.appendChild(card);
  return root;
}

function pageAbout() {
  const root = el('div', 'page');
  root.appendChild(el('h1', null, 'Tentang & Metodologi'));
  const card = section('Tentang situs ini', 'Statistik Indonesia menyajikan angka-angka resmi terbaru tentang Indonesia ' +
    '— penduduk, ekonomi, pendidikan, kesehatan, dan provinsi — dalam grafik dan tabel yang bisa dijelajahi. ' +
    'Situs ini adalah file statis: tidak ada pelacak, tidak ada permintaan jaringan, dan semua grafik digambar di browser dari data yang disertakan.');
  root.appendChild(card);
  const src = section('Sumber data', null);
  const ul = document.createElement('ul');
  for (const s of META.sources) ul.appendChild(el('li', null, s));
  src.appendChild(ul);
  src.appendChild(el('p', 'muted', 'Angka dibulatkan untuk keterbacaan; nilai persisnya ada pada publikasi sumber. ' +
    'Tahun acuan ditulis pada setiap indikator. Situs ini bukan publikasi resmi BPS.'));
  root.appendChild(src);
  return root;
}

// ---- Router ----

const ROUTES = {
  '': pageOverview,
  '/': pageOverview,
  '/population': pagePopulation,
  '/economy': pageEconomy,
  '/education': pageEducation,
  '/health': pageHealth,
  '/regions': pageRegions,
  '/about': pageAbout,
};

export function render() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const fn = ROUTES[hash] ?? pageOverview;
  app.replaceChildren(fn());
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${hash}`);
  });
  window.scrollTo(0, 0);
}
