const prompt = require("prompt-sync")();

let tb = parseFloat(prompt("Masukkan Tinggi Badan (Cm): "));

let beratIdeal = (tb - 100) * 0.9;

console.log("Berat Badan Ideal Adalah = ", beratIdeal, "kg");