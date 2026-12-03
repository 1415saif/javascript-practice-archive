alert("Enter the value of a here!")
let a = prompt("enter a here", "578")
  a = Number.parseInt(a)
alert("You entered  a of type" + (typeof a))
let write = confirm("Do you want to write it on the page")
if(write){
document.write(a)
}
else{ document.write("Pleseallow me to write")
}



