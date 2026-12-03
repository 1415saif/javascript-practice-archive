class password{
  constructor(){
    console.log("Welcome to password genrater")
    this.pass = ""
  }
  generatepassword(len){
    let chars = "abcdefghijklmnopqrstuvwxyz"
    let numbers = "1234567890"
    let special = "!@#$%^&*()|:><?;,."
    if(len<3){
      console.log("Your password should be at least 3 characters long")
    }
    else{
      let i = 0
      while(i<len){
        this.pass += chars[Math.floor(Math.random() * chars.length)]
        this.pass += numbers[Math.floor(Math.random() * numbers.length)]
        this.pass += special[Math.floor(Math.random() * special.length)]
        i+=3
      }
      this.pass = this.pass.substr(0, len)
      return this.pass
    }
  }
}

let p = new password()
console.log(p.generatepassword(7))