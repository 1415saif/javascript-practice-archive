let a = [
  "Initoalizing Hack tool",
  "connecting to facebook",
  "connecting to server1",
  "Connecting failed . Retrying",
  "connecting to server2",
  "connected successfuly",
  "user nam,e i am hurry",
  "trying brute force",
  "200k pasword tried",
  "Match not found",
  " Another 200k pasword tried",
  "Match  found",
  "Accessing accunt",
  "Hack successful"
]

const sleep = async (seconds)=>{
  return new Promise((resolve, reject)=>{
    setTimeout(()=>{resolve(true)}, seconds * 1000)
  })
}
const showhack = async (message)=>{
 await sleep(2)
  // console.log(message)
  text.innerHTML = text.innerHTML + message +"<br>"
}

(async () => {
  for(let i=0; i<a.length; i++){
  await  showhack(a[i])
  }
})()













