const prompt = require("prompt-sync")();

let huruf = prompt("Masukkan huruf : ").toLowerCase();

if ("aiueo".includes(huruf)) {
    console.log("Huruf Vokal");
} else {
    console.log("Huruf Konsonan");
}