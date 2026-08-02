
const question = document.querySelector("#question");
const answeres = document.querySelector("#answeres");
const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const score = document.querySelector("#score");
let totalScore = 0;
        const questions =[
         {
            question: "What does HTML for? " ,
            options:[
            "Hyper Text Markup Language",
               "High Text Machine Language",
                 "Hyperlink Text Management Language" ,
                 "Home Tool Markup Language"
            ] ,
            answer: "Hyper Text Markup Language" ,
        },
         { 
            question:"Which language is used to make a webpage interactive" ,
            options:[
                 "HTML",
                 "CSS",
                 "JavaScript",
                 "SQL"
            ],
            answer:"JavaScript",
         }  , 
        {
            question: "Which CSS property is used to change text color",
            options:[ "font-size","color","background","text-style"],
            answer:"color"
        }
          ]
        button1.addEventListener("click",function(button1){ question.textContent = questions[0].question;
         answeres.innerHTML="";

questions[0].options.forEach(function(option) {
    const optionbutton = document.createElement("button");
    optionbutton.textContent = option;
    answeres.appendChild(optionbutton);

   optionbutton.addEventListener("click", function() {
        if(optionbutton.textContent === questions[0].answer) {
            totalScore += 5;
            score.textContent = "score: " + totalScore;
        } else {
            score.textContent = "score: " + totalScore;
        }
    });
    
});
        });
button2.addEventListener("click", function(button2) {
     question.textContent = questions[1].question;
         answeres.innerHTML="";
     questions[1].options.forEach(function(option) {
    const optionbutton = document.createElement("button");
    optionbutton.textContent = option;
    answeres.appendChild(optionbutton);
     optionbutton.addEventListener("click", function() {
        if(optionbutton.textContent === questions[1].answer) {
            totalScore += 5;
            score.textContent = "score: " + totalScore;
        } else {
            score.textContent = "score: " + totalScore;
        }
    });
          });
        }); 
        button3.addEventListener("click", function(button3) {
     question.textContent = questions[2].question;
         answeres.innerHTML="";
     questions[2].options.forEach(function(option) {
    const optionbutton = document.createElement("button");
    optionbutton.textContent = option;
    answeres.appendChild(optionbutton);
     optionbutton.addEventListener("click", function() {
        if(optionbutton.textContent === questions[2].answer) {
            totalScore += 5;
            score.textContent = "score: " + totalScore;
        } else {
            score.textContent = "score: " + totalScore;
        }
    });
          });
          
});
          

          
          
         
          
          