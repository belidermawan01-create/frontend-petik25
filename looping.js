/**
 * Looping for:
 * nilai awal
 * niali akhit/kondisi akhir
 * inchrement/decrement
 */
for (let i = 0; i < 10; i++) {
    console.log(`Looping Ke-${i}`);
}

/**
 * Looping while:
 * menjalankan kondisi selama kondisi terpenuhi
 * dicek dulu lalu dijalankan
 */

let nilai = 0;
while (nilai < 5) {
    console.log(nilai);
    nilai++;
}

/**
 * Looping Do While:
 * menjalankan kondisi selama kondisi terpenuhi
 * dijalankan dulu baru dicek
 */

let password = "admin123";
do {
    let input = prompt("Masukan Password")
} while (input !=password);
 