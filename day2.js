function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("hello"));
function findMax(arr) {
  return Math.max(...arr);
}

console.log(findMax([10, 5, 20, 8]));
function countVowels(str) {
  let count = 0;
  let vowels = "aeiou";

  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) count++;
  }

  return count;
}

console.log(countVowels("javascript"));
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}