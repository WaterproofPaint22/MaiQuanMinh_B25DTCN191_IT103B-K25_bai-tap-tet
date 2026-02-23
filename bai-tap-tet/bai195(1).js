let originalArray = [5, 12, 8, 20, 3, 15];
let newArray = [];

for (let i = 0; i < originalArray.length; i++) {
  if (originalArray[i] > 10) {
    newArray.push(originalArray[i]);
  }
}

console.log(newArray);