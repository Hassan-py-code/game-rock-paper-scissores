
let buttons=document.querySelectorAll('button');
let resultElement=document.getElementById("result");
let playerScoreEl=document.getElementById('user-score');
let computerScoreEl=document.getElementById("computrt-scroe")
let clear_Score=document.querySelector(".clear-score");




let playScore=0;
let computerScore=0;

buttons.forEach((button)=>{
    button.addEventListener('click',()=>{
       let result= playerRound(button.id,computerPlay());
      resultElement.textContent=result;
    });
});


function computerPlay(){
   let choices=["rock","paper","scissors"];
   let randomChoice=Math.floor(Math.random()*choices.length);
   return choices[randomChoice];
};

function playerRound(playerSelection,computerSelection){
    if(playerSelection===computerSelection){
       
       return "It's a tie!";
    }else if(
       (playerSelection==="rock" && computerSelection ==="scissors")||
       (playerSelection==="paper" && computerSelection==="rock") ||
       (playerSelection==="scissors" && computerSelection==="paper")
    ){
       playScore++;
       playerScoreEl.textContent=playScore;
       return " You Win " +  playerSelection + " beats " + computerSelection;
    }else{
       computerScore++;
       computerScoreEl.textContent=computerScore;
       return " you Lose " + computerSelection + " beats " + playerSelection;
    };
};

clear_Score.addEventListener("click",()=>{
   resultElement.textContent="You Won";
    computerScoreEl.textContent=0;
    playerScoreEl.textContent=0;
})