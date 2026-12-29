


// function getComputerChoice (){
//   let randomValue = Math.random();
//   if(randomValue < 0.33){
//     return "rock";
//   }
//   else if(randomValue < 0.66){
//     return "paper";
//   }
//   else{
//     return "scissors"
//   }
// }




// function getHumanChoice (){
//   let humanChoice = prompt("enter rock, paper, or scissor");
//   return humanChoice;
// }


// function playGame(){
// let humanScore = 0;
// let computerScore = 0;

// function playRound(humanChoice, computerChoice){
//   let caseInsensitive = humanChoice.toLowerCase();
//   if(caseInsensitive === computerChoice){
//     console.log("It is a draw")
//   }
//   else if((humanChoice === "rock" && computerChoice === "scissors") || (humanChoice === "paper" && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")){
//     console.log("you win!")
//     humanScore++
//   }
//   else{
//     console.log("you lose!")
//     computerScore++
//   }
// }

//   playRound(getHumanChoice(),getComputerChoice())
//   playRound(getHumanChoice(),getComputerChoice())
//   playRound(getHumanChoice(),getComputerChoice())
//   playRound(getHumanChoice(),getComputerChoice())
//   playRound(getHumanChoice(),getComputerChoice())


//   if(humanScore > computerScore ){
//     console.log("you are the winner")
//   }

// else if(humanScore < computerScore){
//   console.log("computer is the winner")
// }
//  else {
//    console.log("it is a tie")
//  }
// }

// playGame();
  

// FUNCTION getComputerChoice
//   SET randomValue to Math.random()
//   IF randomValue is less than 0.33 THEN 
//      return "rock"
//   ELSE IF randomValue is less than 0.66 THEN 
//      return "paper"
//   ELSE 
//      return "scissors"


function getComputerChoice(){
  let randomValue = Math.random();
  if(randomValue < 0.33){
    return "rock";
  }
  else if(randomValue < 0.66){
    return "paper";
  }
  else{
    return "scissors"
  }
}

 