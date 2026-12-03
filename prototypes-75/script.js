let a = {
  name2:"harry",
  language:"javascript",
    run:()=>{
    alert(" self run")
  }
}
console.log(a)


let p ={
  run:()=>{
    alert("run")
  }
}
p.__proto__ = {
  name:"jacky"
}
a.__proto__ = p
a.run()

console.log(a.name)