function countLetters(str) {
  let letterCount = {};
  str = str.toLowerCase();
    for (let i = 0; i < str.length; i++) {
      let char = str[i];
      if (char.match(/[a-z]/)) {
        if (letterCount[char]) {
          letterCount[char]++;
        } else {
          letterCount[char] = 1;
        }
      }
    }
    return letterCount;
  }