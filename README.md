# Statistika — Pusat Data Indonesia

**Indonesia's national statistics, offline-first.** A dependency-free static site presenting official BPS (Statistics Indonesia) data — population, GDP, inflation, employment, poverty and HDI — that runs entirely from local files, on desktop and mobile, with no build step and no network calls. Every figure cites its BPS release number and year, so the data can be audited back to the source.

**Live:** https://febbyutomo.github.io/statistika-pusat-data-indonesia/

Maintained by [@FebbyUtomo](https://github.com/FebbyUtomo). Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

![Beranda](screenshots/1-beranda.jpg)

---


[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/FebbyUtomo/statistika-pusat-data-indonesia/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/FebbyUtomo/statistika-pusat-data-indonesia/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Situs statistik nasional Indonesia — data resmi BPS, berjalan offline dari file statis, di desktop maupun HP. Entri untuk [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) di make.fun.

## Isi

- **Beranda** — 6 kartu angka utama (penduduk, PDB, inflasi, pengangguran, kemiskinan, IPM) + grafik PDB.
- **Penduduk** — proyeksi penduduk 2015–2025 dan 5 provinsi terpadat.
- **Ekonomi** — pertumbuhan PDB, PDB nominal dan per kapita, struktur PDB 2024 menurut 17 lapangan usaha.
- **Harga & Inflasi** — inflasi tahun kalender 2021–2025.
- **Ketenagakerjaan** — TPT dan jumlah penganggur (Sakernas).
- **Kemiskinan** — penduduk miskin, kemiskinan ekstrem, gini, IPM.
- **Sumber Data** — semua angka bersumber dari BPS dengan tahun dan nomor rilis.

## Data

Seluruh angka dari Badan Pusat Statistik (BPS). Struktur PDB 2024 memakai BPS, Berita Resmi Statistik No. 17/02/Th. XXVIII, 5 Februari 2025 (Tabel 1, ADHB).

## Menjalankan

Jalankan `node serve.mjs` lalu buka http://localhost:8080 — tanpa build step, tanpa jaringan keluar. (Membuka `app/index.html` langsung dari file bisa diblokir browser karena ES module; server lokal kecil ini jalan keluarnya. Alternatif: `python3 -m http.server -d app 8080`.)

## Lisensi

MIT
