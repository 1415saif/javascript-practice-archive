class Animal{
  constructor(name){
    this.name = Animal.capitalize (name)
  }
  walk(){
    alert("Animal " + this.name + " is walking")
  }
  static capitalize(){
    return name.charAt(0).toUppercase() + name.substr(1, name.length)
  }
}



j = new Animal("jack")
j.walk()

