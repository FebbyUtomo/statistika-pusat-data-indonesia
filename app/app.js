// Perute hash dan perender halaman Statistika.
// Rute: #/ (Beranda), #/penduduk, #/ekonomi, #/harga, #/kerja, #/miskin,
// #/sumber. Setiap halaman dirender dari data.js, grafik digambar oleh
// charts.js. Pilihan pengguna (rentang, indikator, tab, filter) disimpan di
// `ui` sehingga gambar ulang saat jendela diubah ukurannya tidak meresetnya.

import {
  META, POPULATION, POP_GROWTH, TOP_PROVINCES, GDP_GROWTH, GDP_NOMINAL,
  GDP_PER_CAPITA, GDP_STRUCTURE, GDP_EXPENDITURE, INFOKOM_GROWTH_Q4_2024,
  INFLATION, UNEMPLOYMENT, UNEMPLOYED_COUNT, FEB_AUG, POVERTY, WELFARE,
  HEADLINES,
} from "./data.js";
import { drawLineChart, drawBarChart, drawHBarChart, formatValue } from "./charts.js";

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll("nav.main-nav a")];

// Pilihan pengguna yang bertahan saat halaman digambar ulang.
const ui = {
  popRange: 11,
  popMetric: "total",
  popSortDesc: true,
  gdpMetric: "growth",
  infTab: "trend",
  labTab: "tpt",
};

const PAGES = {
  "": { title: "Beranda", render: renderHome },
  penduduk: { title: "Penduduk", render: renderPopulation },
  ekonomi: { title: "Ekonomi", render: renderEconomy },
  harga: { title: "Harga & Inflasi", render: renderPrices },
  kerja: { title: "Ketenagakerjaan", render: renderLabor },
  miskin: { title: "Kemiskinan", render: renderPoverty },
  sumber: { title: "Sumber Data", render: renderSources },
};

function currentPage() {
  const hash = location.hash.replace(/^#\/?/, "").split("?")[0];
  return PAGES[hash] ? hash : "";
}

function route() {
  const page = currentPage();
  navLinks.forEach((a) => a.classList.toggle("active", a.dataset.page === page));
  PAGES[page].render();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);

let resizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => PAGES[currentPage()].render(), 200);
});

function sourceNote(text) {
  return `<p class="source-note"><strong>Sumber:</strong> ${text}</p>`;
}

function esc(q) {
  return q.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// ---------------- Beranda ----------------
function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <h1>Indonesia dalam angka, dijelaskan dengan jujur.</h1>
      <p>Enam indikator utama dari Badan Pusat Statistik (BPS) — penduduk,
      ekonomi, harga, pekerjaan, dan kemiskinan — dengan grafik yang bisa
      dijelajahi dan sumber yang jelas di setiap angka.</p>
      <div class="hero-cta">
        <a class="btn" href="#/ekonomi">Lihat pertumbuhan ekonomi</a>
        <a class="btn ghost-dark" href="#/sumber">Cara kami mengutip data</a>
      </div>
    </section>
    <div class="kpi-grid">
      ${HEADLINES.map((h) => `
        <a class="kpi" href="#/${h.page}">
          <div class="kpi-value">${h.value}</div>
          <div class="kpi-label">${h.label}</div>
          <div class="kpi-sub">${h.sub}</div>
          <span class="kpi-delta">${h.delta}</span>
        </a>`).join("")}
    </div>
    <div class="two-col wide-left">
      <section class="card">
        <h3>Pertumbuhan ekonomi 2019–2025</h3>
        <p class="hint">PDB tumbuh 5,03% pada 2024 dan 5,11% pada 2025. Tahun 2020
        adalah satu-satunya kontraksi dalam deret ini, saat pandemi.</p>
        <canvas id="homeGrowth" class="chart"></canvas>
        ${sourceNote("BPS, Berita Resmi Statistik Pertumbuhan Ekonomi, 2019–2025.")}
      </section>
      <section class="card">
        <h3>Apa yang berubah pada 2024?</h3>
        <ul class="fact-list">
          <li><strong>Penduduk 281,6 juta jiwa</strong> — naik 1,04% dari 2023, laju
          paling lambat dalam satu dekade terakhir.</li>
          <li><strong>Kemiskinan 8,57%</strong> (September 2024) — pertama kali
          di bawah 9% dalam sejarah pencatatan BPS.</li>
          <li><strong>Inflasi 1,57%</strong> — terendah sejak 2021 dan di bawah
          batas bawah sasaran Bank Indonesia (1,5%).</li>
          <li><strong>TPT 4,91%</strong> — lebih rendah dari sebelum pandemi
          (5,23% pada Agustus 2019).</li>
          <li><strong>PDB per kapita Rp78,6 juta</strong> (US$4.960,3).</li>
        </ul>
        <p class="hint">Semua angka di atas memakai tahun data 2024 kecuali
        dinyatakan lain. Rincian dan tabel lengkap ada di tiap halaman topik.</p>
      </section>
    </div>
    <section class="card">
      <h3>Jelajahi berdasarkan topik</h3>
      <p class="hint">Setiap halaman punya grafik interaktif, tabel yang bisa
      dicari, dan catatan sumber. Mulai dari yang paling sering dicari:</p>
      <div class="controls">
        <a class="btn" href="#/penduduk">Penduduk</a>
        <a class="btn" href="#/ekonomi">Ekonomi</a>
        <a class="btn" href="#/harga">Harga &amp; Inflasi</a>
        <a class="btn" href="#/kerja">Ketenagakerjaan</a>
        <a class="btn" href="#/miskin">Kemiskinan</a>
      </div>
    </section>`;
  drawBarChart(document.getElementById("homeGrowth"),
    GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value })),
    { unit: "%", highlightLast: true });
}

// ---------------- Penduduk ----------------
function renderPopulation() {
  app.innerHTML = `
    <h2 class="page-title">Penduduk</h2>
    <p class="page-lede">Indonesia adalah negara berpenduduk terbesar keempat di
    dunia. Pertumbuhannya melambat — dari 1,13% pada 2022 menjadi 1,01%
    pada 2025 — tetapi jumlahnya tetap bertambah sekitar 3 juta jiwa
    setiap tahun.</p>
    <section class="card">
      <h3>Jumlah penduduk Indonesia</h3>
      <div class="controls">
        <label>Rentang:</label>
        <div class="segmented" id="popRange">
          <button type="button" data-range="5">5 thn</button>
          <button type="button" data-range="11">11 thn</button>
        </div>
        <label for="popMetric">Tampilkan:</label>
        <select id="popMetric">
          <option value="total">Jumlah penduduk (juta jiwa)</option>
          <option value="growth">Laju pertumbuhan (% per tahun)</option>
        </select>
      </div>
      <canvas id="popChart" class="chart"></canvas>
      ${sourceNote("BPS, Proyeksi Penduduk Indonesia dan Sensus Penduduk 2020; angka 2025 adalah proyeksi pertengahan tahun BPS.")}
    </section>
    <div class="two-col">
      <section class="card">
        <h3>Provinsi berpenduduk terbanyak, 2024</h3>
        <p class="hint">Lima provinsi teratas menampung 56,1% penduduk Indonesia;
        tiga di antaranya ada di Pulau Jawa.</p>
        <canvas id="provChart" class="chart"></canvas>
        ${sourceNote("BPS, Jumlah Penduduk menurut Provinsi, pertengahan 2024.")}
      </section>
      <section class="card">
        <h3>Angka kunci</h3>
        <ul class="fact-list">
          <li><strong>281,6 juta jiwa</strong> pada pertengahan 2024.</li>
          <li><strong>284,44 juta jiwa</strong> pada pertengahan 2025.</li>
          <li><strong>Kepadatan 147 jiwa/km²</strong> (2023), tetapi Jawa jauh
          lebih padat daripada pulau lain.</li>
          <li><strong>Jawa Barat 50,35 juta jiwa</strong> — provinsi terbesar,
          17,9% dari seluruh penduduk.</li>
          <li><strong>Laju 1,01%</strong> pada 2025, terendah dalam deret ini.</li>
        </ul>
      </section>
    </div>
    <section class="card">
      <h3>Tabel penduduk 2015–2025</h3>
      <div class="controls">
        <input type="search" id="popFilter" placeholder="Cari tahun, mis. 2022" aria-label="Cari tahun">
        <button class="btn ghost" id="popSort" type="button">Urutkan: terbaru dulu</button>
      </div>
      <table class="data" id="popTable">
        <thead><tr><th>Tahun</th><th class="num">Jumlah (juta jiwa)</th><th class="num">Laju (%)</th></tr></thead>
        <tbody></tbody>
      </table>
      ${sourceNote("BPS, 2015–2025. Laju 2015–2019 tidak ditampilkan karena memakai dasar sensus berbeda.")}
    </section>`;

  const drawPop = () => {
    const data = ui.popMetric === "total"
      ? POPULATION.slice(-ui.popRange).map((d) => ({ label: String(d.year), value: d.value }))
      : POP_GROWTH.slice(-ui.popRange).map((d) => ({ label: String(d.year), value: d.value }));
    drawLineChart(document.getElementById("popChart"), data,
      { unit: ui.popMetric === "total" ? "jt" : "%" });
  };
  const markRange = () => {
    document.querySelectorAll("#popRange button").forEach((b) =>
      b.classList.toggle("on", Number(b.dataset.range) === ui.popRange));
  };
  markRange();
  document.querySelectorAll("#popRange button").forEach((b) => {
    b.addEventListener("click", () => {
      ui.popRange = Number(b.dataset.range);
      markRange();
      drawPop();
    });
  });
  const metricSel = document.getElementById("popMetric");
  metricSel.value = ui.popMetric;
  metricSel.addEventListener("change", (e) => { ui.popMetric = e.target.value; drawPop(); });
  drawPop();
  drawHBarChart(document.getElementById("provChart"), TOP_PROVINCES, {
    unit: "jt",
    valueText: (d) => formatValue(d.value, "jt") + "  (" + d.share.toLocaleString("id-ID") + "%)",
  });

  const tbody = document.querySelector("#popTable tbody");
  const sortBtn = document.getElementById("popSort");
  const renderTable = () => {
    const q = (document.getElementById("popFilter").value || "").trim();
    let rows = POPULATION.map((d) => {
      const g = POP_GROWTH.find((x) => x.year === d.year);
      return { year: d.year, value: d.value, growth: g ? g.value : null };
    });
    if (q) {
      rows = rows.filter((r) =>
        String(r.year).includes(q) || String(r.value).includes(q.replace(",", ".")));
    }
    rows.sort((a, b) => (ui.popSortDesc ? b.year - a.year : a.year - b.year));
    tbody.innerHTML = rows.length ? rows.map((r) => `
      <tr><td>${r.year}</td><td class="num">${formatValue(r.value, "jt")}</td>
      <td class="num">${r.growth === null ? "—" : formatValue(r.growth, "%")}</td></tr>`).join("")
      : `<tr><td colspan="3">Tidak ada tahun yang cocok dengan “${esc(q)}”.</td></tr>`;
  };
  sortBtn.textContent = ui.popSortDesc ? "Urutkan: terbaru dulu" : "Urutkan: terlama dulu";
  document.getElementById("popFilter").addEventListener("input", renderTable);
  sortBtn.addEventListener("click", () => {
    ui.popSortDesc = !ui.popSortDesc;
    sortBtn.textContent = ui.popSortDesc ? "Urutkan: terbaru dulu" : "Urutkan: terlama dulu";
    renderTable();
  });
  renderTable();
}

// ---------------- Ekonomi ----------------
function renderEconomy() {
  const structTotal = GDP_STRUCTURE.reduce((s, d) => s + d.value, 0);
  app.innerHTML = `
    <h2 class="page-title">Ekonomi</h2>
    <p class="page-lede">PDB Indonesia 2024 mencapai Rp22.139 triliun dengan
    pertumbuhan 5,03%. Konsumsi rumah tangga adalah penopang terbesar —
    54,04% dari PDB menurut pengeluaran.</p>
    <section class="card">
      <h3>Indikator ekonomi, 2019–2025</h3>
      <div class="controls">
        <label for="gdpMetric">Indikator:</label>
        <select id="gdpMetric">
          <option value="growth">Pertumbuhan PDB (% y-on-y)</option>
          <option value="nominal">PDB harga berlaku (Rp triliun)</option>
          <option value="capita">PDB per kapita (Rp juta/tahun)</option>
        </select>
      </div>
      <canvas id="gdpChart" class="chart"></canvas>
      ${sourceNote("BPS, Berita Resmi Statistik Pertumbuhan Ekonomi (rilis 5 Februari 2025 untuk tahun 2024; rilis 2026 untuk tahun 2025). PDB nominal 2019–2021 tidak ditampilkan karena memakai seri revisi berbeda.")}
    </section>
    <section class="card">
      <h3>Struktur PDB 2024: 17 lapangan usaha</h3>
      <p class="hint">Industri pengolahan tetap lapangan usaha terbesar,
      18,98% dari PDB. Ke-17 sektor di bawah berjumlah ${structTotal.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% —
      sisanya 4,30% adalah Pajak Dikurang Subsidi atas Produk.</p>
      <canvas id="structChart" class="chart-tall"></canvas>
      ${sourceNote("BPS, Berita Resmi Statistik No. 17/02/Th. XXVIII, 5 Februari 2025 (Tabel 1). Pangsa dihitung terhadap PDB total Rp22.139,0 triliun, atas dasar harga berlaku.")}
      <div class="callout info" style="margin-top:12px"><p><strong>Jangan tertukar:</strong>
      angka ${INFOKOM_GROWTH_Q4_2024.toLocaleString("id-ID")}% untuk Informasi dan Komunikasi
      adalah <em>laju pertumbuhan y-on-y Triwulan IV-2024</em>, bukan pangsa. Pangsa struktur
      Infokom yang benar adalah 4,34% (Rp960,0 triliun).</p></div>
    </section>
    <div class="two-col">
      <section class="card">
        <h3>Menurut pengeluaran, 2024</h3>
        <canvas id="expChart" class="chart"></canvas>
        ${sourceNote("BPS, BRS Pertumbuhan Ekonomi Triwulan IV-2024, 5 Februari 2025.")}
      </section>
      <section class="card">
        <h3>Yang menggerakkan 2024</h3>
        <ul class="fact-list">
          <li><strong>Konsumsi rumah tangga</strong> tumbuh 4,94% dan
          menyumbang 54,04% PDB.</li>
          <li><strong>Investasi (PMTB)</strong> tumbuh 4,61%, porsi 29,15%.</li>
          <li><strong>Jasa Lainnya</strong> tumbuh paling cepat, 9,80%.</li>
          <li><strong>Ekspor barang dan jasa</strong> 22,18% dari PDB.</li>
          <li><strong>PDB per kapita US$4.960,3</strong> — melewati ambang
          negara berpendapatan menengah-atas Bank Dunia (US$4.465).</li>
        </ul>
      </section>
    </div>
    <section class="card">
      <h3>Tabel struktur PDB 2024 (lengkap)</h3>
      <table class="data"><thead><tr><th>Kode</th><th>Lapangan usaha</th><th class="num">ADHB (Rp T)</th><th class="num">Pangsa (%)</th></tr></thead>
      <tbody>
        ${GDP_STRUCTURE.map((d) => `
          <tr><td>${d.code}</td><td>${d.name}</td>
          <td class="num">${d.adhb.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>
          <td class="num">${d.value.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td></tr>`).join("")}
        <tr><td>—</td><td><strong>Nilai Tambah Bruto (jumlah 17 sektor)</strong></td>
          <td class="num"><strong>21.186,8</strong></td><td class="num"><strong>95,70</strong></td></tr>
        <tr><td>—</td><td>Pajak Dikurang Subsidi atas Produk</td>
          <td class="num">952,2</td><td class="num">4,30</td></tr>
        <tr><td>—</td><td><strong>Produk Domestik Bruto (PDB)</strong></td>
          <td class="num"><strong>22.139,0</strong></td><td class="num"><strong>100,00</strong></td></tr>
      </tbody></table>
      ${sourceNote("BPS, BRS No. 17/02/Th. XXVIII, 5 Februari 2025 (Tabel 1).")}
    </section>
    <section class="card">
      <h3>Tabel pertumbuhan ekonomi</h3>
      <div class="controls">
        <input type="search" id="gdpFilter" placeholder="Cari tahun, mis. 2020" aria-label="Cari tahun">
      </div>
      <table class="data"><thead><tr><th>Tahun</th><th class="num">Pertumbuhan (%)</th><th class="num">PDB (Rp T)</th><th class="num">PDB/kapita (Rp jt)</th></tr></thead>
      <tbody id="gdpBody"></tbody></table>
      ${sourceNote("BPS. Sel kosong berarti seri tersebut tidak diterbitkan untuk tahun itu dalam rilis yang dikutip.")}
    </section>`;

  const drawGdp = () => {
    const sel = document.getElementById("gdpMetric").value;
    const canvas = document.getElementById("gdpChart");
    if (sel === "growth") {
      drawBarChart(canvas, GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value })),
        { unit: "%", highlightLast: true });
    } else if (sel === "nominal") {
      drawLineChart(canvas, GDP_NOMINAL.map((d) => ({ label: String(d.year), value: d.value })),
        { unit: "T" });
    } else {
      drawLineChart(canvas, GDP_PER_CAPITA.map((d) => ({ label: String(d.year), value: d.value })),
        { unit: "Rp jt" });
    }
  };
  const gdpSel = document.getElementById("gdpMetric");
  gdpSel.value = ui.gdpMetric;
  gdpSel.addEventListener("change", (e) => { ui.gdpMetric = e.target.value; drawGdp(); });
  drawGdp();

  const structCanvas = document.getElementById("structChart");
  const wide = structCanvas.clientWidth >= 560;
  // Layar sempit: pakai nama pendek supaya label tidak terpotong; nama
  // lengkap tetap ada di tabel di bawah grafik.
  const structItems = wide ? GDP_STRUCTURE
    : GDP_STRUCTURE.map((d) => ({ ...d, name: d.short ?? d.name }));
  drawHBarChart(structCanvas, structItems, {
    unit: "%",
    labelWidth: wide ? 300 : 150,
    rowHeight: 40,
    valueText: (d) => d.value.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%",
  });
  drawHBarChart(document.getElementById("expChart"), GDP_EXPENDITURE, {
    unit: "%",
    labelWidth: 170,
    valueText: (d) => d.value.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%",
  });

  const body = document.getElementById("gdpBody");
  const renderGdpTable = () => {
    const q = (document.getElementById("gdpFilter").value || "").trim();
    const rows = GDP_GROWTH.filter((d) => !q || String(d.year).includes(q));
    body.innerHTML = rows.length ? rows.map((d) => {
      const n = GDP_NOMINAL.find((x) => x.year === d.year);
      const c = GDP_PER_CAPITA.find((x) => x.year === d.year);
      return `<tr><td>${d.year}</td><td class="num ${d.value < 0 ? "num-down" : "num-up"}">${formatValue(d.value, "%")}</td>
        <td class="num">${n ? formatValue(n.value, "T") : "—"}</td>
        <td class="num">${c ? formatValue(c.value, "Rp jt") : "—"}</td></tr>`;
    }).join("") : `<tr><td colspan="4">Tidak ada tahun yang cocok.</td></tr>`;
  };
  document.getElementById("gdpFilter").addEventListener("input", renderGdpTable);
  renderGdpTable();
}

// ---------------- Harga & Inflasi ----------------
function renderPrices() {
  app.innerHTML = `
    <h2 class="page-title">Harga &amp; Inflasi</h2>
    <p class="page-lede">Inflasi 2024 sebesar 1,57% — terendah dalam lima tahun
    terakhir dan di bawah sasaran Bank Indonesia 2,5% ±1%. Pada 2025
    inflasi kembali naik ke 2,92%.</p>
    <section class="card">
      <h3>Inflasi tahun kalender (Desember y-on-y)</h3>
      <div class="tabs" id="infTabs">
        <button data-tab="trend" type="button">Tren tahunan</button>
        <button data-tab="read" type="button">Cara membaca inflasi</button>
      </div>
      <div id="infTrend">
        <canvas id="infChart" class="chart"></canvas>
        ${sourceNote("BPS, Berita Resmi Statistik Inflasi, Desember 2021–2025.")}
      </div>
      <div id="infRead" hidden>
        <ul class="fact-list">
          <li><strong>Inflasi 1,57%</strong> artinya harga rata-rata barang dan
          jasa pada Desember 2024 naik 1,57% dibanding Desember 2023.</li>
          <li>Angka ini dihitung dari <strong>Indeks Harga Konsumen (IHK)</strong>
          di 90 kota, memakai tahun dasar 2018 = 100.</li>
          <li><strong>Sasaran Bank Indonesia</strong> adalah 2,5% ±1% — jadi
          rentang 1,5% sampai 3,5% dianggap terkendali.</li>
          <li>Lonjakan 2022 (5,51%) terjadi setelah penyesuaian harga BBM
          bersubsidi pada September 2022; setelah itu inflasi kembali turun.</li>
          <li>Inflasi rendah bukan berarti harga turun — harga tetap naik,
          hanya lebih pelan.</li>
        </ul>
      </div>
    </section>
    <section class="card">
      <h3>Inflasi per tahun</h3>
      <table class="data"><thead><tr><th>Tahun</th><th class="num">Inflasi (%)</th><th>Terhadap sasaran BI</th></tr></thead>
      <tbody>${INFLATION.map((d) => `
        <tr><td>${d.year}</td><td class="num ${d.value > 3.5 ? "num-down" : "num-up"}">${formatValue(d.value, "%")}</td>
        <td>${d.value >= 1.5 && d.value <= 3.5 ? "Dalam sasaran" : "Di luar sasaran"}</td></tr>`).join("")}
      </tbody></table>
      ${sourceNote("BPS. Sasaran 2,5% ±1% berlaku untuk periode ini.")}
    </section>
    <div class="callout"><p><strong>Catatan:</strong> situs ini memakai inflasi
    tahun kalender (Desember terhadap Desember tahun sebelumnya), angka yang
    dipakai BPS dalam rilis tahunannya. Inflasi bulanan memakai pembanding
    bulan yang sama tahun sebelumnya dan bisa berbeda.</p></div>`;

  const drawInf = () => {
    drawLineChart(document.getElementById("infChart"),
      INFLATION.map((d) => ({ label: String(d.year), value: d.value })),
      { unit: "%", color: "#b42318" });
  };
  const applyTab = () => {
    document.querySelectorAll("#infTabs button").forEach((b) =>
      b.classList.toggle("on", b.dataset.tab === ui.infTab));
    const trend = ui.infTab === "trend";
    document.getElementById("infTrend").hidden = !trend;
    document.getElementById("infRead").hidden = trend;
    if (trend) drawInf();
  };
  document.querySelectorAll("#infTabs button").forEach((b) => {
    b.addEventListener("click", () => { ui.infTab = b.dataset.tab; applyTab(); });
  });
  applyTab();
}

// ---------------- Ketenagakerjaan ----------------
function renderLabor() {
  app.innerHTML = `
    <h2 class="page-title">Ketenagakerjaan</h2>
    <p class="page-lede">Tingkat Pengangguran Terbuka (TPT) Agustus 2024 sebesar
    4,91% — turun dari 7,07% pada Agustus 2020 dan lebih rendah dari sebelum
    pandemi. Penduduk usia kerja Agustus 2024: 215,37 juta orang.</p>
    <section class="card">
      <h3>Pasar kerja Indonesia</h3>
      <div class="tabs" id="labTabs">
        <button data-tab="tpt" type="button">Tingkat pengangguran (%)</button>
        <button data-tab="count" type="button">Jumlah penganggur (juta orang)</button>
      </div>
      <canvas id="labChart" class="chart"></canvas>
      ${sourceNote("BPS, Keadaan Ketenagakerjaan Indonesia (Sakernas Agustus), 2020–2026.")}
    </section>
    <section class="card">
      <h3>Perbandingan Februari vs Agustus</h3>
      <p class="hint">TPT biasanya sedikit naik dari Februari ke Agustus
      karena lulusan baru masuk ke angkatan kerja.</p>
      <table class="data"><thead><tr><th>Periode</th><th class="num">TPT (%)</th><th class="num">Penganggur (juta)</th></tr></thead>
      <tbody>
        ${FEB_AUG.map((r) => `
          <tr><td>${r.period}</td><td class="num">${formatValue(r.tpt, "%")}</td>
          <td class="num">${r.count.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td></tr>`).join("")}
      </tbody></table>
      ${sourceNote("BPS, rilis Sakernas Februari dan Agustus 2024–2026. Rata-rata upah buruh Agustus 2026: Rp3,42 juta per bulan (BPS).")}
    </section>
    <div class="callout"><p><strong>Yang perlu diingat:</strong> TPT hanya
    menghitung orang yang aktif mencari kerja. Orang yang berhenti mencari
    kerja — misalnya karena mengurus rumah tangga penuh — tidak masuk
    hitungan penganggur, jadi TPT bukan ukuran seluruh orang tanpa pekerjaan.</p></div>`;

  const drawLab = () => {
    const data = ui.labTab === "tpt" ? UNEMPLOYMENT : UNEMPLOYED_COUNT;
    drawLineChart(document.getElementById("labChart"),
      data.map((d) => ({ label: String(d.year), value: d.value })),
      { unit: ui.labTab === "tpt" ? "%" : "jt", color: "#1d4ed8" });
  };
  const applyTab = () => {
    document.querySelectorAll("#labTabs button").forEach((b) =>
      b.classList.toggle("on", b.dataset.tab === ui.labTab));
    drawLab();
  };
  document.querySelectorAll("#labTabs button").forEach((b) => {
    b.addEventListener("click", () => { ui.labTab = b.dataset.tab; applyTab(); });
  });
  applyTab();
}

// ---------------- Kemiskinan ----------------
function renderPoverty() {
  app.innerHTML = `
    <h2 class="page-title">Kemiskinan</h2>
    <p class="page-lede">Pada September 2024, 8,57% penduduk Indonesia hidup di
    bawah garis kemiskinan — 24,06 juta orang, angka terendah yang pernah
    dicatat BPS. Setahun kemudian turun lagi ke 8,25%.</p>
    <section class="card">
      <h3>Persentase penduduk miskin</h3>
      <canvas id="povChart" class="chart"></canvas>
      ${sourceNote("BPS, Profil Kemiskinan di Indonesia (Susenas), Maret 2023 – September 2025.")}
    </section>
    <div class="two-col">
      <section class="card">
        <h3>Di luar angka utama</h3>
        <ul class="fact-list">
          <li><strong>Gini ratio 0,379</strong> (Maret 2024), membaik dari
          0,388 pada Maret 2023 — ketimpangan menyempit.</li>
          <li><strong>Kemiskinan ekstrem 0,83%</strong> (2024), turun dari
          1,12% pada 2023.</li>
          <li><strong>IPM 75,02</strong> (2024), naik ke <strong>75,90</strong>
          pada 2025.</li>
          <li>Penurunan September 2024: <strong>1,16 juta orang</strong>
          keluar dari kemiskinan dibanding Maret 2024.</li>
        </ul>
      </section>
      <section class="card">
        <h3>Bagaimana garis kemiskinan dihitung?</h3>
        <p>BPS memakai <strong>garis kemiskinan</strong>: rupiah minimum per
        orang per bulan untuk memenuhi kebutuhan makanan (2.100 kkal per
        hari) dan kebutuhan non-makanan dasar. Garis ini berbeda tiap
        provinsi dan antara kota dan desa — jadi “miskin” di Jakarta
        tidak sama nilainya dengan “miskin” di daerah lain.</p>
        <p class="hint">September 2024: garis kemiskinan naik 2,11% dari
        Maret 2024, tetapi jumlah penduduk miskin tetap turun.</p>
      </section>
    </div>
    <section class="card">
      <h3>Tabel kemiskinan</h3>
      <table class="data"><thead><tr><th>Periode</th><th class="num">Penduduk miskin (%)</th><th class="num">Jumlah (juta orang)</th></tr></thead>
      <tbody>${POVERTY.map((d) => `
        <tr><td>${d.label}</td><td class="num num-up">${formatValue(d.value, "%")}</td>
        <td class="num">${d.people.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td></tr>`).join("")}
      </tbody></table>
      ${sourceNote("BPS, Susenas Maret dan September.")}
    </section>`;

  drawLineChart(document.getElementById("povChart"),
    POVERTY.map((d) => ({ label: d.label, value: d.value })),
    { unit: "%", color: "#0d7a6f" });
}

// ---------------- Sumber Data ----------------
function renderSources() {
  app.innerHTML = `
    <h2 class="page-title">Sumber Data</h2>
    <p class="page-lede">Semua angka di situs ini berasal dari publikasi
    resmi Badan Pusat Statistik (BPS) dan siaran pers pemerintah yang
    mengutip rilis BPS. Tidak ada angka yang dikarang atau diperkirakan
    sendiri.</p>
    <div class="method-list">
      <section class="card">
        <h3>Publikasi yang dikutip</h3>
        <ul class="fact-list">
          <li><strong>Berita Resmi Statistik No. 17/02/Th. XXVIII,
          Pertumbuhan Ekonomi Indonesia Triwulan IV-2024</strong>, BPS,
          5 Februari 2025 (Tabel 1 — struktur PDB 2024).</li>
          <li><strong>Berita Resmi Statistik Pertumbuhan Ekonomi</strong>,
          BPS, rilis 2026 (tahun 2025).</li>
          <li><strong>BRS Inflasi</strong>, BPS, Desember 2021–2025.</li>
          <li><strong>Keadaan Ketenagakerjaan Indonesia</strong>, BPS
          (Sakernas Agustus), 2020–2026.</li>
          <li><strong>Profil Kemiskinan di Indonesia</strong>, BPS (Susenas),
          Maret 2023 – September 2025.</li>
          <li><strong>Proyeksi Penduduk Indonesia 2020–2035</strong> dan
          Sensus Penduduk 2020, BPS.</li>
          <li><strong>Statistik Indonesia 2024</strong>, BPS.</li>
        </ul>
      </section>
      <section class="card">
        <h3>Metode dan batasan</h3>
        <ul class="fact-list">
          <li>Angka penduduk memakai <strong>pertengahan tahun</strong>;
          angka Dukcapil (berbasis NIK) memakai cut-off berbeda dan
          angkanya tidak sama — situs ini memakai BPS.</li>
          <li>Pertumbuhan ekonomi memakai <strong>y-on-y</strong> (tahun
          terhadap tahun sebelumnya).</li>
          <li>Inflasi memakai <strong>Desember y-on-y</strong>, angka
          tahun kalender BPS.</li>
          <li>TPT memakai <strong>Agustus</strong> tiap tahun supaya
          antar-tahun bisa dibandingkan.</li>
          <li>Struktur PDB memakai <strong>pangsa terhadap PDB total</strong>;
          ke-17 lapangan usaha berjumlah 95,70%, sisanya 4,30% adalah
          Pajak Dikurang Subsidi atas Produk.</li>
          <li>Bila satu angka tidak bisa diverifikasi dari rilis BPS,
          angka itu tidak kami tampilkan.</li>
        </ul>
      </section>
    </div>
    <section class="card">
      <h3>Periksa sendiri</h3>
      <p>Buka situs resmi BPS di <strong>bps.go.id</strong> dan cari
      “Berita Resmi Statistik” untuk rilis yang sama. Setiap halaman
      situs ini mencantumkan nama publikasi dan periode datanya di bawah
      grafik dan tabel, supaya Anda bisa menemukan angka yang sama di
      sumber aslinya.</p>
      <p class="hint">Situs ini dibuat oleh Statistika sebagai proyek
      independen dan bukan situs resmi BPS. “Statistika” adalah nama
      proyek ini, bukan lembaga pemerintah. Data terakhir diperbarui:
      ${META.updated}.</p>
    </section>`;
}

route();
