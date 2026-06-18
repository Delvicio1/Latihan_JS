const prompt = require("prompt-sync")( );

let belanja = parseInt(prompt("Masukkan Nilai Belanja: "));

let hasil = Math.floor(belanja / 25) * 25;

console.log("Hasil Pembulatan = Rp" + hasil);
