// const sayHello = ()=>{
//   console.log("Hello")
// }
// sayHello()


const x =  {
  name: "Harry",
    role: "js develpor",
    exp: 30,
    show: function(){
      // let that = this
      // console.log(this)
      setTimeout(function(){
    console.log(`The name is ${this.name}\nThe role is ${this.role}`)
        },2000)
    }
}
x.show()





