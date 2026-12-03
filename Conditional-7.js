let a = prompt(" Hey whats your age?")
a = Number.parseInt(a) // Converting the string to a number
if (a < 0) {
  alert("This is an invalid age");
}
else if (a < 9) {
  alert("You are a kid you can not even think of driving");
}
else if (a < 18 && a >= 9) {
  alert("You are a kid you can  think of driving after 18");
}
else {
  alert("You can now drive as you are above 18");
}
console.log("Done")
// Home work - explore switch statement and write basic program in the comment
console.log("You can ", a < 18 ? "not drive" : "drive")


















