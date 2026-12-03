submit.addEventListener("click", (e)=>{
  e.preventDefault()
  let titlec = title.value
  let descc = desc.value
  localStorage.setItem("todo", jSON.stringfy([titlec, descc]))
  console.log(e)
  todo.inerHTML = `
  <h1>${titlec} </h1>
  <p> ${descc}</P>
  `
})


deleteBtn.addEventListener("click", (e)=>{
  e.preventDefault()
localStrage.removeItem("todo")
  todo.inerHTML = ""
})