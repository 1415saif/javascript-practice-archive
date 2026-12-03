class RailwayForm{
  submit(){
    alert(this.name + "form submitted for train number" + this.trainno)
  }
  cancel(){
    alert(this.name +"cancelled form for train number" + this.trainno)
  }
  fill(givenname, trinno){
    this.name = givenname
    this.trainno = trainno
  }
}
// cereate formfor harry
let harryform1 = new RailwayForm()   
let harryform = new RailwayForm()   
//fill the  form with detail
harryform.fill("Harry", 12344)
harryform.fill("Harry", 1234412)

// cereate formfor Rohan

let Rohanform = new RailwayForm()
//fill the  form with detail

Rohanform.fill("Rohan", 222420)

harryform.submit()
Rohanform1.submit()
Rohanform.cancel()



