const prompt = require("prompt-sync")();

let a =parseInt(prompt("Sisi a: "));
let b =parseInt(prompt("Sisi b: "));
let c =parseInt(prompt("Sisi c: "));

let jumlah = a * a + b * b;
let terbesar = c * c;

if(jumlah === terbesar) {
    console.log("Segitiga siku-siku");
} else if(jumlah > terbesar) {
    console.log("Segitiga Lancip");
} else {
    console.log("Segitiga Tumpul");
}