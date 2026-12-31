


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
//      RETURN "rock"
//   ELSE IF randomValue is less than 0.66 THEN 
//      RETURN "paper"
//   ELSE 
//      RETURN "scissors"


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


// FUNCTION getHumanChoice 
//   SET humanChoice to prompt("enter rock,paper, or scissors")
//       RETURN humanChoice

function getHumanChoice(){
  let humanChoice = prompt("enter rock,paper, or scissors");
  return humanChoice ;
}
 

// SET humanScore to 0
// SET computerScore to 0

let humanScore = 0;
let computerScore = 0;


// FUNCTION playRound (humanChoice, computerChoice)
//     SET humanChoice to lowerCase
    
    

//     IF humanChoice is rock and computerChoice is scissors THEN 
//        display: "You win! Rock beats Scissors"
          //     SET  humanScore++

//     ELSE IF humanChoice is paper and computerChoice is rock THEN 
//        display: "You win! Paper beats Rock"
          //     SET  humanScore++

//     ELSE IF humanChoice is scissors and computerChoice is paper THEN 
//        display: "You win! Scissors beats Paper"
          //     SET  humanScore++

//     ELSE IF computerChoice is rock and humanChoice is scissors THEN 
//        display: "Computer win! Rock beats Scissors"
          //     SET  humanScore++

//     ELSE IF computerChoice is paper and humanChoice is rock THEN 
//        display: "Computer win! Paper beats Rock"
        //     SET  computerScore++

//     ELSE IF computerChoice is rock and humanChoice is scissors THEN 
//        display: "Computer win! Scissors beats Paper"
       //     SET  computerScore++

//     ELSE humanChoice is equal to computerScore THEN 
//        display: " It is a tie "
      //     SET  computerScore++




    
function playRound(humanChoice, computerChoice){
  let caseIncentive = humanChoice.toLowerCase();

  if(caseIncentive === "rock" && computerChoice === "scissors"){
    console.log("You win! Rock beats Scissors");
    humanScore++
  }
  else if(caseIncentive === "paper" && computerChoice === "rock"){
    console.log("You win! Paper beats rock");
    humanScore++
  }
  else if(caseIncentive === "scissors" && computerChoice === "paper"){
    console.log("You win! Scissors beats Paper");
    humanScore++
  }

  else if(computerChoice === "rock" && caseIncentive === "scissors"){
    console.log("Computer win! Rock beats Scissors")
      computerScore++
  }

  else if(computerChoice === "paper" && caseIncentive === "rock"){
    console.log("Computer win! Paper beats Rock")
      computerScore++
  }

  else if(computerChoice === "scissors" && caseIncentive === "paper"){
    console.log("Computer win! Scissors beats Paper")
      computerScore++
  }

}



