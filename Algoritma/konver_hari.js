const prompt = require("prompt-sync")();

let totalHari = parseInt(prompt("Masukkan Jumlah Hari Proyek: "));

let tahun = Math.floor(totalHari / 365);
sisa = totalHari % 365;

let bulan = parseInt(sisa / 30);
hari = sisa % 30;

console.log(`${tahun} tahun ${bulan}bulan ${hari} hari` );
