const time =document.querySelector('#time');
const clock =document.querySelector('.clock');
const dateInfo =document.querySelector('#dateInfo');
const date =document.querySelector('.date');
const weatherInfo =document.querySelector('#weatherInfo');
const notes =document.querySelector('.notes');
const saveNotes =document.querySelector('#saveNotes');
const notesList =document.querySelector('#notesList');
const notes1 =document.querySelector('#notes1');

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
 time.textContent = `${hours}:${min}:${sec}  ${ampm}`;
}
function updateDate(){
    const now = new Date();
    const date = now.getDate();
    const month = now.getMonth() + 1;
    const year= now.getFullYear();
    
    dateInfo.textContent=`${date}/${month}/${year}`
}

updateDate(); 
  setInterval(updateClock,1000);

  const apiKey = API_KEY ;
  const url = '';

fetch(url)
.then(response=>response.json())
.then(data=>{
    
})
