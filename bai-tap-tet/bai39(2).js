function createArray(N) {
  if (N <= 0) {
    return [];
  }
    return [N].concat(createArray(N - 1));
}

let N = 10;
let resultArray = createArray(N);
console.log(resultArray);