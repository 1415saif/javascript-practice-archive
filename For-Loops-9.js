// Program to add first a natural numbers

let sum = 0
let n = prompt(" Enter the value of n")
n = Number.parseInt(n)
for (let i = 0; i < n; i++) {
  sum += (i + 1)
  // console.log((i+1), "+")
}
console.log("sum of first " + n + "natural number is " + sum)
/*
let obj = {
  harry: 90,
  shubh:45,
  shivika:56,
  ritika: 57,
  shiv: 23,
}
// For in Loop
for ( let a in obj){
  console.log("Marks of " + a + "  are " + obj[a])
}
// For of loop
for ( let b of "harry" ){
  console.log(b)
}
*/











