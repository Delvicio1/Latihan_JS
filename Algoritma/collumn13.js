const prompt = require("prompt-sync")();

let angka = prompt("Masukkan Angka: ");

if (angka % 2 === 0 ) {
    console.log("Bilangan Genap");
} else {
    console.log("Bilangan Ganjil");
}