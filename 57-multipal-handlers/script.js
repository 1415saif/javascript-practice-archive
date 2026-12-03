let p1 = new Promise((resolve,reject)=>{
setTimeout(()=>{
  resolve(1);
}, 2000)
    })
p1.then(() => {
 console.log("Hurrah")
  return new Promise((resolve, rejecte)=>{
    setTimeout(()=>{
      resolve(6)
    }, 6000)
  })
}).then((value)=>{
  console/log(value)
})

  p1.then(() => {
    console.log("Congrstulationj this promise is resolved now")

})
