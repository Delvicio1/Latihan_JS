const prompt = require("prompt-sync")();

const angka = parseInt(prompt("Masukkan Angka: "));

if (angka > 0 ) {
    console.log("Bilangan positif");
} else if ( angka < 0 ) {
    console.log("Bilangan negatif");
} else {
    console.log("Bilangan Nol");
}