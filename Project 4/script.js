let random=parseInt(Math.random()*100+1);

const submit=document.querySelector("#submit");
const userinput=document.querySelector("#num");
const guess_slote=document.querySelector("#pre-guess");
const remainig=document.querySelector("#Remaining");
const lowOrHi=document.querySelector(".hilow");
const startOver=document.querySelector("#result");

const p=document.createElement("p");
let prevGuess=[];
let numGuess=0;
let playgame=true;

if(playgame){
    submit.addEventListener("click",function(e){
        e.preventDefault();
        const guess=parseInt(userinput.value);
        validateGuess(guess);
    });
}

function validateGuess(guess){
   if(isNaN(guess)){
     displayMessage("Please enter a number");
   }
   else if(guess<1){
    alert("Please enter a value greater than 0");
   }
   else if(guess>100){
    alert("Please enter a value less than 100");
   }
   else{
    prevGuess.push(guess);
    if(numGuess===10){
        displayGuess(guess)
        displayMessage(`Game Over. Random Number was ${random}`);
        endGame();
    }
    else{
        displayGuess(guess);
        checkGuess(guess);
    }
   }
}

function checkGuess(guess){
    if(guess===random){
        displayMessage(`You Guess it correct`);
        endGame();
    }
    else if(guess>random){
        displayMessage(`You guess is too high. `)
    }
    else if(guess<random){
        displayMessage(`Your Guess is Too Low`)
    }
}

function displayGuess(guess){
    userinput.value="";
    guess_slote.innerHTML +=`  ${guess}`
    numGuess++;
    remainig.innerHTML= `${10-numGuess}`
}

function displayMessage(message){
    lowOrHi.innerHTML=`<h2>${message}</h2>`
}

function endGame(){
    userinput.value="";
    userinput.setAttribute("disabled","");
    submit.setAttribute("disabled","");
    p.classList.add('button');
    p.innerHTML=`<h2 id="newGame">Start New Game</h2>`;
    startOver.appendChild(p);
    playgame=false;
    newGame();
}

function newGame(){
    const newGameButton=document.querySelector("#newGame")
    newGameButton.addEventListener("click", function (e){ 
        random=parseInt(Math.random()*100+1);
        prevGuess=[];
        numGuess=0;
        guess_slote.innerHTML="";
        remainig.innerHTML=`${10-numGuess}`;
        userinput.removeAttribute('disabled')
        submit.removeAttribute('disabled')
        startOver.removeChild(p);
        displayMessage(``)
        playgame=true;
    })
}