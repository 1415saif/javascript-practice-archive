
try{
let age = prompt("Enteryour age")
  age = Number.parseInt(age)
if(age>120){
  throw new Referenceerror("This is probably not true")
}
}catch(error){
  console.log(error.name)
  console.log(error.message)
  console.log(error.stack)
}

console.log("Thescript is still running")