// Statistika — Pusat Data Indonesia (entri best-national-statistics-site).
// Node 22, standard library only. Situsnya adalah folder app/ di samping
// file ini: file statis biasa yang dibuka browser di app/index.html
// (ES module, CSS, tanpa build step), isinya file-file sendiri — tidak ada
// yang dimuat dari jaringan. Program ini menyerahkan situs: menyalin app/
// dan screenshots/ dari samping file ini ke /output dan menulis
// /output/dossier.json, ringkasan yang dibaca juri, dengan pustaka make.fun
// yang divendor. Biarkan vendor/makefun-frontend.ts apa adanya: scorer
// mengharuskan dossier.json sama persis byte demi byte dengan yang ditulis
// salinan pustaka miliknya.
//
// Jalankan di luar grader dengan MAKEFUN_OUTPUT_DIR sebagai pengganti
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Batas scorer (reference/gate.json): hanya text_max_bytes yang membentuk
// byte; sisanya menolak entri yang akan ditolak scorer (lebih dari
// 4 screenshot atau satu di atas 256 KiB; lebih dari 993 file/direktori
// di app/ atau 16 MiB file app/).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
