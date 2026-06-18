const prompt = require("prompt-sync")();

let x = parseInt(prompt("Masukkan Nilai X: "));
let y = parseInt(prompt("Masukkan Nilai Y: "));

if ( x > 0 && y > 0 ) {
    console.log("Kuadran I");
} else if ( x < 0 && y > 0) {
    console.log("Kuadran II");
} else if ( X < 0 && y < 0) {
    console.log("Kuadran III") 
} else if ( x > 0 && y < 0) {
    console.log("Kuadran IV")
} else {
    console.log(" Tidak terletak di kuadran mana pun")
}
    