// Create a new function named getComputerChoice.
// :Write the code so that getComputerChoice will randomly return one of the following string values “rock”, “paper” or “scissors”.
// Hint: The Math.random method returns a random number that’s greater than or equal to 0 and less than 1. Think about how you can use this to conditionally return one of the multiple choices.

// FUNCTION getComputerChoice()

//   SET randomNumber To Math.random

//   IF randomValue is less than 0.33 THEN 
//      RETURN "scissors"
//   ELSE IF  randomValue is greater than 0.66 THEN 
//      RETURN "rock" 
//   ELSE 
//      RETURN "paper"

//  END IF


function getComputerChoice(){
    let randomValue = Math.random();
    if (randomValue < 0.33){
        return "scissors";
    }
    else if(randomValue < 0.66){
        return "rock";
    }
    else{
        return "paper"
    }
}





// Step 3: Write the logic to get the human choice
// Your game will be played by a human player. You will write a function that takes the user choice and returns it.

// Create a new function named getHumanChoice.
// Write the code so that getHumanChoice will return one of the valid choices depending on what the user inputs.
// Hint: Use the prompt method to get the user’s input.
// You do not need to handle reprompting if the user enters an invalid input, as that would require things we will teach later. For now, just assume the user will always enter a valid choice.



// FUNCTION getHumanChoice()
//   PROMPT for user choice (rock,paper,scissors) and store as HumanChoice 
//   RETURN humanChoice
// END FUNCTION      


function getHumanChoice(){
    let humanChoice = prompt("rock, paper and scissors");
    return humanChoice;
}


// Step 4: Declare the players score variables
// Your game will keep track of the players score. You will write variables to keep track of the players score.

// Create two new variables named humanScore and computerScore in the global scope.
// Initialize those variables with the value of 0.


// SET  humanScore To 0
// SET computerScore To 0

let humanScore = 0;
let computerScore = 0;


// Step 5: Write the logic to play a single round
// Your game will be played round by round. You will write a function that takes the human and computer player choices as arguments, plays a single round, increments the round winner’s score and logs a winner announcement.

// Create a new function named playRound.
// Define two parameters for playRound: humanChoice and computerChoice. Use these two parameters to take the human and computer choices as arguments.
// Make your function’s humanChoice parameter case-insensitive so that players can input “rock”, “ROCK”, “RocK”, or other variations.
// Write the code for your playRound function to console.log a string value representing the round winner, such as: “You lose! Paper beats Rock”.
// Increment the humanScore or computerScore variable based on the round winner.


// FUNCTION  playRound(humanChoice,computerChoice)
//    SET humanChoice to lowerCase

//  IF humanChoice equals computerChoice  THEN 
//      DISPLAY : "It is a tie"
     
// IF (humanChoice is "rock" and computerChoice is "scissors")
//    OR (humanChoice is "scissors" and computerChoice is "paper")
//    OR (humanChoice is "paper" and computerChoice is "rock") THEN 
//    display : "You won" + humanChoice + beat + computerChoice
//    humanScore++



// ELSE 
//     DISPLAY : "You lose!!" + computerChoice + beat + humanChoice
//     computerScore+++
//     END IF 
// END FUNCTION 


function playRound(humanChoice , computerChoice){
    humanChoice = humanChoice.toLowerCase()
    if (humanChoice === computerChoice){
        console.log("It's is a tie!");
    }
    else if((humanChoice === "rock" && computerChoice === "scissors") 
        || (humanChoice === "scissors" && computerChoice === "paper") 
        || (humanChoice === "paper" && computerChoice === "rock")){
            console.log("You won!" + " " + humanChoice + " " + "beat" + " " +  computerChoice)
            humanScore++;
        }
    else{
        console.log("You lose!" + " " + computerChoice + " " + "beat" + " " + humanChoice)
        computerScore++;
    }
}

(playRound("scissors", "scissors")) 