// "Payung Merah di Stasiun Gambir"
// A short story in Bahasa Indonesia, written to be turned into an AI
// animation: one vivid character, one concrete setting, one turn, and an
// ending that lands. The program writes the story to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Setiap hujan turun di Stasiun Gambir, Pak Wiryo membuka lapak payungnya: " +
  "dua belas payung warna-warni menggantung di tiang bambu, disewakan lima " +
  "ribu rupiah sekali jalan. Suatu malam, seorang perempuan berjas hujan " +
  "kuning meminjam payung terakhirnya — payung merah bergagang kayu " +
  "berbentuk burung — dan berjanji mengembalikannya besok. Besok tak pernah " +
  "datang. Dua ratus empat belas hari hujan berlalu, dan kait payung itu " +
  "tetap kosong; setiap pagi Wiryo mengelap kait itu sampai mengilap. Lalu " +
  "suatu pagi yang cerah, seorang gadis kecil datang membawa payung merah " +
  "itu, sepatu merahnya kebesaran dua nomor, dan payung itu ia peluk " +
  "seperti boneka. 'Ibu menyuruhku " +
  "mengembalikannya,' katanya. 'Katanya payung ini menemaninya pulang di " +
  "hari terburuknya.' Dari lipatan payung, Wiryo menemukan selembar kertas " +
  "basah: 'Terima kasih. Hujan akhirnya berhenti.' Wiryo menatap gadis itu " +
  "lama, jemarinya gemetar, lalu menggantung payung merah itu kembali — bukan untuk disewakan, " +
  "melainkan untuk dikenang.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
console.log(`Wrote /output/entry.txt (${[...STORY].length} characters)`);
