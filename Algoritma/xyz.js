const prompt = require("prompt-sync")();

let x = parseInt(prompt("Masukkan Nilai x: "));
let y = parseInt(prompt("Masukkan Nilai y: "));
let z = parseInt(prompt("Masukkan Nilai z: "));
let temp = x;

x = y;
y = z;
z = temp;

console.log("X =", x);
console.log("Y =", y);
console.log("Z =", z);
