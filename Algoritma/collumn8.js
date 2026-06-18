const prompt = require("prompt-sync")();

let jarak = parseInt (prompt("Masukkan Jumlah Jarak (Cm); "));

let km = Math.floor(jarak / 100000);
let sisa = jarak % 100000;

let m = Math.floor(sisa / 100);
let cm = sisa % 100;

console.log(`Jarak yang ditempuh = ${km} Km + ${m} M + ${cm} Cm`);