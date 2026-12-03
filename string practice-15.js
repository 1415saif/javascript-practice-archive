// Chapter 4 practic
// Problem-1
let str ="Har\""
console.log(str.length)
// Problem -2
const sentence = 'The quick brown fox jumps over the lazy dog.';
const word = 'fox';
console.log(sentence.includes(word))
console.log(`The word "${word}" ${sentence.includes(word) ? 'is' : 'is not'} in the sentence`);

// Problem -3
console.log(word.toLowerCase())
console.log(word.toUpperCase())
let str2 = " Plese give Rs 1000"
// let amount = str2.slice("Please give Rs".length)
let amount = Number.parseInt (str2.slice(15))
console.log(amount)
console.log(typeof amount)
// Problem-5
let friend = "Deepika"
friend[3] = "r"
console.log(friend)//friendis not changed, because it is imutable








