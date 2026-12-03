async function Harry () {
let delhiWeather = new Promise((resolve, reject)=>{
  setTimeout(()=>{
    resolve("27 deg")
  }, 2000)
})
let bangalorWeather = new Promise((resolve, reject)=>{
  setTimeout(()=>{
    resolve("21 deg")
  }, 5000)
})
  // delhiWeather.then(alert)
  // bangalorWeather.then(alert)
  
  console.log("fetching deli weather pleas wait...")
  let delhiW = await delhiWeather
console.log("fetching bangalor weather" + delhiW)

  
  console.log("fetching bangelor weather pleas wait...")
  
 let bangalorW = await bangalorWeather
  console.log("fetching bangalor weather" + bangalorW)
  return[delhiW, bangalorW]
}
const cherry = async () => {
  console.log("i am cheery and i am not waiting")
}

const main1 = async () =>{  
console.log("welcome to weather controle Room")
let a = await Harry()
let b = await cherry()
}
  main1()