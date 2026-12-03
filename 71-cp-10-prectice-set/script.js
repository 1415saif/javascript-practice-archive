let url = "https://kontests.net/api/v1/all"
let response = fetch(url)
response.then((v)=>{
  return v.json()
}).then((contests)=>{
  console.log(contests)
  iHTML = ""
  for(item in contests){
    console.log(contests[item])
    iHTML += `
         <div class="card" style="width: 18rem;">
        <img src="https://img.freepik.com/free-vector/data-science-programming_39422-1055.jpg?w=2000" class="card-img-top" alt="...">
        <div class="card-body">
          <h5 class="card-title">${contests[item].name}</h5>
          <p class="card-text">Status is ${contests[item].status}and site is${contests[item].site}</p>
          <p class="card-text">In 24 Hours ?${contests[item].in_24_Hours}</p>
          <p>Starts at:${contests[item].start_time}</p>
          <p>Starts at:${contests[item].end_time}</p>
          <a href="${contests[item].url}" class="btn btn-primary">visit Contest</a>
        </div>
      </div>
    `
  }
cardContainer.innerHTML = iHTML
})





//********** notes app


// let a= prompt("Enter your note")
// localStorage.setItem("note", a)
// alert("Your note is"+ n)
// if (a){
// let n = localStorage.getItem("note")
// }


// let c = confirm("Do you want to dlete your note")
// if(c){
//   localStorge.removeItem("note")
//   alert("Note deleted successfully")
// }












