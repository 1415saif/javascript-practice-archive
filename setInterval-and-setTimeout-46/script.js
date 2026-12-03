document.write("Hello")

const sum = (a, b) => {
console.log("Yes i am running" + (a +b))
  a + b
}

setTimeout(sum, 1000, 1, 2)
setInterval(function(){
  console.log("setInterval")
}, 3000  )
// let a = setTimeout(function(){
//   alert("I am inside of setTimeout")
// },   2000)

// let b = prompt("Do you want to run the setTimeout?")
// if("n" == b){
//   clearTimeout(a)
// }
// console.log(a)