import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Omelette 90 Detik — sarapan cepat untuk pagi sibuk.

Bahan (1 porsi): 2 telur besar, 1 sdm susu, 1/4 sdt garam, sejumput lada hitam, 1 sdt mentega, 2 sdm keju cheddar parut, 1 sdm daun bawang iris.

Cara: 1) Kocok telur, susu, garam dan lada 20 detik sampai berbusa. 2) Lelehkan mentega di wajan anti lengket 20 cm di api sedang, 30 detik sampai berbusa. 3) Tuang telur, aduk perlahan dengan spatula 20 detik sampai mengental. 4) Tabur keju dan daun bawang, kecilkan api, tutup 30 detik sampai keju meleleh. 5) Lipat jadi dua, geser ke piring. Total 90 detik.

Variasi: 1) Jamur Keju: tambah 3 sdm jamur tumis dan ganti cheddar dengan keju Swiss. 2) Pedas: tambah 1 sdm sambal dan mozzarella, tabur irisan cabai rawit.

Tips: 1) Angkat saat masih sedikit basah — telur lanjut matang di piring dan tidak jadi karet. 2) Wajan harus panas sebelum telur masuk supaya tidak lengket dan tetap keemasan. 3) Kocok sampai berbusa: udara inilah yang membuat omelette mengembang dan lembut.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} chars)`);
