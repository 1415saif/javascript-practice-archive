let arr = [45, 23, 21]
// console.log(arr)
// array map mathod
let a = arr.map((element, index, array) => {
  console.log(element, index, array)
  return element + 1
})
// console.log(a)

// Array filter mathod
let arr2 = [45, 23, 21, 0, 3, 5,]
let a2 = arr2.filter((a) => {
  return a < 10
})
// console.log(a2, arr2)

// Array reduce mathod
let arr3 = [1, 2, 3, 5, 2, 1]
const reduce_function = (h1, h2) => {
  return h1 + h2
}
let newarr3 = arr3.reduce(reduce_function)
console.log(newarr3)








