import { mkdirSync, writeFileSync } from "node:fs";

// Satu baris jawaban: apakah semua air sama, dan kenapa?
// Twist: harga/nasib — air keran gratis, air mineral mahal, air mata tak ternilai,
// padahal ketiganya sama-sama H2O. Satu baris, tanpa newline di akhir,
// supaya panjangnya persis di bawah batas 140 karakter gate.
const entry =
  "Tidak — air keran gratis, air mineral Rp5.000, air mata tak ternilai: sama-sama H2O, beda nasib.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
