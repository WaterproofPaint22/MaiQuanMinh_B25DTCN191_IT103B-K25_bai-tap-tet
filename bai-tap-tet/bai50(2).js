let inputString = "Hello, World!";
let asciiString = "";
for (let i = 0; i < inputString.length; i++) {
  asciiString += inputString.charCodeAt(i) + " ";
}
console.log(asciiString);