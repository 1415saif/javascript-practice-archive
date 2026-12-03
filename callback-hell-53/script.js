//Syncronous programming

// let a = prompt("what is your name");
// let b = prompt("What is your age");
// let c = prompt("What is your favourite color");
// console.log(a + " is " + b + " years old and has "+ c + " favourite color.");

//ASyncronous programming
// co

//callsbacks
//Syncronous programming

// let a = prompt("what is your name");
// let b = prompt("What is your age");
// let c = prompt("What is your favourite color");
// console.log(a + " is " + b + " years old and has "+ c + " favourite color.");

//ASyncronous programming
// co

//callsbacks
function loadScript(src, callback) {
  var script = document.createElement("script");
  script.src = src;
  script.onload = function() {
    console.log("loaded script with SRC: " + src)
    callback(src);
  }
  document.body.appendChild(script);
}

function Hello(src) {
  alert("Hello World" + src);
}



function goodmorning(error, src) {
  if(error){
    console.log(error)
    sendEmergencyMessageToCeo();
    return
  }
  alert('good morning' + src);
}

loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js", goodmorning)
