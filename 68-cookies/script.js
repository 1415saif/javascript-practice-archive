console.log(document.cookie)
document.cookie = "name=harry1123233"
document.cookie = "name2=harry1123233"
document.cookie = "name=harry"
let key = prompt("Enter your key")
let value = prompt("Enter your value")
document.cookie = `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
console.log(document.cookie)