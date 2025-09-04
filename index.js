let title =document.getElementById("title")
let author =document.getElementById("author")
let year=document.getElementById("year")

let submitcontainer=[]
let idkordi=""
if(localStorage.getItem("we") !=null){
  submitcontainer=JSON.parse(localStorage.getItem("we"))
display()
}
function submit(){
let library={
title :title.value,
  author:author.value,
  year:year.value,
}

submitcontainer.push(library);
localStorage.setItem("we" ,JSON.stringify(submitcontainer))
console.log(submitcontainer);

display()
clearinput()
}
function display(){
  let shanta="";
  for(let i=0 ;i<submitcontainer.length ; i++)
  {
  shanta+=` <tr>
      <th scope="row">${i}</th>
      <td>${submitcontainer[i].title}</td>
      <td>${submitcontainer[i].author}</td>
      <td>${submitcontainer[i].year}</td>
      <td><button onclick="deletesubmit(${i})" class="btn btn-info">Delete</button></td>
      <td><button onclick="updutesumbit(${i})" class="btn btn-warning">update</button></td>
    </tr>`
  }
    document.getElementById("t-body").innerHTML=shanta
}
function deletesubmit(index){
  submitcontainer.splice(index,1);

  localStorage.setItem("we" ,JSON.stringify(submitcontainer))
  display()
}
function updutesumbit(index){
  
  title.value=submitcontainer[index].title
  author.value=submitcontainer[index].author
  year.value=submitcontainer[index].year
  idkordi=index
}
function update(){
   let library={
  title:title.value,
  author:author.value,
  year:year.value,
};
submitcontainer [idkordi] =library
localStorage.setItem("we" ,JSON.stringify(submitcontainer))
display()
clearinput()
}



















function clearinput(){
  title.value=""
  author.value=""
  year.value=""

}

