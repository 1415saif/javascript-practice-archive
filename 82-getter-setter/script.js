class Animal{
  constructor(name){
    this._name = name
  }
  fly(){
    console.log("main ur rha hon")
  }
  get name(){
    return this._name
  }
  set name(newName){
     this._name = newName
  }
  
}

class rabit extends Animal{
  eatcarrot(){
    console.log("Eating carrot")
  }
}

let a =  new rabit("Bruno")
a.fly()
console.log(a.name)
a.name = ("jack")
console.log(a.name)
let c =  56


console.log(a instanceof Animal)
console.log(a instanceof rabit)
console.log(c instanceof Animal)





