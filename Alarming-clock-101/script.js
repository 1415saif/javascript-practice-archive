function play() {
  var audio = new Audio('https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3');
  audio.play();
}

setInterval(()=>{
  let d = new Date()
time.innerHTML = d.toDateString() + " " + d.toTimeString()
}, 1000)


const setAlarm = (seconds)=>{
  
  let d = new Date().getTime()
  setTimeout(()=>{
    play()
  }, seconds*1000)

  setInterval(()=>{
   secondsLeft = - (new Date().getTime()  - (d + seconds * 1000))
    if(secondsLeft >0) {
      
    alarm.innerHTML = "Alarm is running" + Math.floor(secondsLeft / 1000) + " seconds"
    }
  })
}

let s = prompt("when will you want to alrm?")
setAlarm(parseInt(s))






