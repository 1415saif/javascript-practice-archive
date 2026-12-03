const a = async (text, n=2) => {
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve(text)
    },1000 *n)
  })
}

(
async()=>{
 let text =  await a("Hello")
  console.log(text)
  text = await a("world")
  console.log(text)
}
)()



function sum(a, b, c) {
  return a + b + c
}

let x = [1, 3, 5]
console.log(sum(...x));



(
async()=>{
 let text =  await a("i am resolving after 1 second", 1)
  console.log(text)
  text = await a("i am resolving after 4 second", 4)
  console.log(text)
}
)()





