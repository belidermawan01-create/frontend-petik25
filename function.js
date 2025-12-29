/**
 * Function adalah block kode yng dapat di gunakan kembali
 * untuk meakukan tugas tertentu.
 * macam-macam Function
 * 1. function declaration
 * 2. functon expression
 * 3. Arrow functon
 */

// 1.function declaration
function sapa(nama) {
    console.log(`Halo ${nama}`);
};

sapa("Ucup");

// 2.function expression
const salam = function (nama) {
    console.log(`Assalamu'alaikum ${nama}`);
};
salam("Ucup");


// 3.Arrow function
const ucap = (nama) => {
    console.log(`Selamat datang ${nama}`);
};
ucap("Ucup")