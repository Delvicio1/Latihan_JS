// soal 9
// Tanggal :  13 Juni 2026
// Pembuat: Delvicio Putra

const prompt = require("prompt-sync")();

let p = parseInt(prompt("Masukkan panjang: "));
let l = parseInt(prompt("Masukkan lebar: "));

let luas =  p * l;
let keliling = 2 * (p + l);
console.log("Luas :" , luas); 
console.log("keliling =", keliling);
