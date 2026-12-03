class Employee{
  login(){
    console.log(`Employee has logged in`)
  }
  
  logout(){
    console.log(`Employee has logged out`)
  }
  requestLeaves(Leaves){
    console.log(`Empolyee has requested ${Leaves} leaves - Auto aproved`)
  }
}


class Programmer extends Employee{
  requestCoffee(x){
    console.log(`Employee has requested ${x} coffee `)
  }
    requestLeaves(Leaves){
      super.requestLeaves(4)
      console.log("One extra is granted")
    // console.log(`Empolyee has requested ${Leaves + 1} leaves (one extra)`)
  }
}

let e = new Programmer()
e.login()
e.requestLeaves(3)


