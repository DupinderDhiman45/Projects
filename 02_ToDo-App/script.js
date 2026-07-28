const input = document.querySelector("#input") ;
const button = document.querySelector("#button");
const Input =document.querySelector("#Input") ;
const tasklist = document.querySelector(".tasklist");
button.addEventListener("click",function(){
    const task = input.value;
    const li =  document.createElement("li");
    li.textContent = task ;
    tasklist.appendChild(li) ;
    
});