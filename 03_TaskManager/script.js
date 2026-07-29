const input = document.querySelector(".task");
const button = document.querySelector(".button");
const list = document.querySelector(".list  ul");

button.addEventListener("click",function(){
    const task = input.value;
    let li = document.createElement("li") ;
    li.textContent = task;
    list.appendChild(li) ;
}) ;