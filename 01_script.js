console.log("JavaScript connected ");
const timeElement = document.getElementById("time");
const dateElement = document.getElementById("date");

function updateClock(){
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
   let ampm ;
    if (hours>=12){
    ampm ="PM" ;
} else { 
    ampm= "AM" ;
}
if(hours>12){
    hours = hours - 12 ;
}
hours =String(hours).padStart(2,"0");
const min = String(minutes).padStart(2,"0");
const sec= String(seconds).padStart(2,"0");
 timeElement.textContent = `${hours}:${min}:${sec}  ${ampm}`;
}
function updateDate(){
    const now = new Date();
    const date = now.getDate();
    const month = now.getMonth() + 1;
    const year= now.getFullYear();
    
    dateElement.textContent=`${date}/${month}/${year}`
}

updateDate(); 
  setInterval(updateClock,1000);

  