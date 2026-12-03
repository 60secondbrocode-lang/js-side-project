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

//      END IF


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

console.log(getComputerChoice());