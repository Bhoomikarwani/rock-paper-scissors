let userScore=0;
let compScore=0;
let msg=document.querySelector("#msg");
let userScorePara=document.querySelector("#user-score");
let compScorePara=document.querySelector("#comp-score");


//konsi choice ko select kiya gya hai
const choices = document.querySelectorAll(".choice");
choices.forEach((choice)=>{
     choice.addEventListener("click", ()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
     });
});

const genCompChoice =()=>{
    let options = ["rock" ,"paper" , "scissors"]
    let randomIdx=Math.floor(Math.random()*3);
    return options[randomIdx];
}

const drawGame=() =>{
    console.log("Game was draw");
    msg.innerText="Game was Draw. Play again. ";
     msg.style.backgroundColor ="#14213d";
}

const showWinner = (userWin , userChoice ,compChoice) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        console.log("you win!");
        msg.innerText= `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor ="green";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        console.log("you lose!");
        msg.innerText= `You lose. ${compChoice} beats your ${userChoice}`;
         msg.style.backgroundColor ="red";
    }
}

const playGame=(userChoice)=>{
    console.log("user choice =",userChoice);
    //generate computer choice
     const compChoice= genCompChoice();
     console.log("Computer Choice= ",compChoice);

     if(userChoice==compChoice){
        //Draw Game
        drawGame();
     }
     else{
        let userWin=true;
        if(userChoice==="rock"){
            //compchocies = scissors , paper
            userWin= compChoice==="paper"? false : true;
        }
        else if (userChoice=== "paper"){
            //compchocies = scissors , rock
             userWin= compChoice==="scissors"?false : true;
        }
        else{
            //now automatically userchoice = scissors
            //compchoice=rock ,paper
            userWin= compChoice==="rock"?false : true;
        }
        showWinner(userWin, userChoice ,compChoice);
     }
}