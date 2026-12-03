let x =  function(e) {
  consle.log(e.target)
  console.log(e)
// alert("Hello World1!")
}

let y =  function(e){
  console.log(e)
alert("Hello World2!")
}

btn.addEventListener('click', x)

// btn.addEventListener('click', y)

// let a = prompt("What is your favourite number"); 

// if(a==2){
//   btn.removeEventListener('click', x)
// }