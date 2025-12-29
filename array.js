/**
 * Array:
 * Membuat array bisa dengan
 * 1.[]
 * 2.Array()
 */
const fruits = ["Apel","Anggur", "Jeruk"];
const animals = Array("Kucing", "singa", "Elang");

// fruits.push("Mangga"); // Namabah dari belakang 
// animals.unshift("Kambing") // Nambah dari depan

// // fruits.forEach((fruit) => console.log(fruit));
// // animals.forEach((animals) => console.log(animals));

// fruits.shift(); // Hapus dari depan
// animals.pop(); // Hapus dari belakang

// fruits.forEach((fruit) => console.log(fruit));
// animals.forEach((animals) => console.log(animals));

const fruitsUpper = fruits.map((fruit) => fruit.toUpperCase())
console.log(fruitsUpper);

const logNameFruits = fruits.filter((fruit) => fruit.length > 5);
console.log(logNameFruits);

const combine = [...fruits, ...animals];

const foundItems = combine.find(
    (item) => item.toLocaleLowerCase() == "apel".toLocaleLowerCase());
console.log(foundItems);

console.log(combine.includes("Singa"));


