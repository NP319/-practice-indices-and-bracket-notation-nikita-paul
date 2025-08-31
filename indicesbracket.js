let library = [
  ["The Hobbit", "1984", "Pride and Prejudice"],   // Shelf 0
  ["Inception", "The Matrix", "Interstellar"],     // Shelf 1
  ["Harry Potter", "The Lion King", "Toy Story"]   // Shelf 2
];

console.log(library[0][0]); 
console.log(library[0][1]); 
console.log(library[0][2]); 

console.log(library[1][0]); 
console.log(library[1][1]); 
console.log(library[1][2]); 

console.log(library[2][0]);
console.log(library[2][1]); 
console.log(library[2][2]); 

for (let row = 0; row < 3; row++) {
  for (let item = 0; item < 3; item++) {
    console.log(library[row][item]);
  }
}

for (let i = 0; i < library[1].length; i++) {
  console.log(library[1][i]);
}
