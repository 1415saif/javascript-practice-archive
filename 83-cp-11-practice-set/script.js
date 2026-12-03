class complex{
  constructor(real, imaginary){
    this.real = real
    this.imaginary = imaginary
  }
  add(num){
    this.real = this.real + num.real
    this.imaginary = this.imaginary + num.imaginary
  }
  get imaginary(){
    return this._imaginary
  }
  
  get real(){
    return this._real
  }
  set imaginary (newimaginary){
    this._imaginary = newimaginary
  }
  set real (newReal){
    this._real = newReal
  }
}

let a = new complex(2, 4)
console.log(a.real, a.imaginary)
a.real = 10
a.imaginary = 10
let b = new complex(6, 2)
a.add(b)
console.log(`${a.real}+${a.imaginary}`)






// class human{
//   constructor(name, favfood){
//     this.name = name
//     this.favfood = favfood
//   }
//   walk(){
//     console.log(this.name + "human is walking")
//   }
// }

// class student extends human{
//     walk(){
//     console.log(this.name + " :student is walking")
//   }
// }

// let o = new student("Harry", "Bhindi")
// o.walk()

// console.log(o instanceof human )
























