let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let randChoice = Math.floor(Math.random() * 3) + 1;
  switch (randChoice) {
    case 1:
      return "rock";
      break;
    case 2:
      return "paper";
      break;
    default:
      return "scissors";
      break;
  }
}

function getHumanChoice() {
  return prompt("Enter rock, paper or scissors");
}

function playRound(humanChoice, computerChoice) {
  humanChoice = typeof humanChoice == "string" && humanChoice.toLowerCase();

  if (humanChoice == "rock" && computerChoice == "scissors") {
    console.log("You win! Rock beats scissors.");
    humanScore++;
  } else if (computerChoice == "rock" && humanChoice == "scissors") {
    console.log("You lose!  Rock beats scissors.");
    computerScore++;
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    console.log("You win! Scissors beats paper.");
    humanScore++;
  } else if (computerChoice == "scissors" && humanChoice == "paper") {
    console.log("You lose! Scissors beats paper.");
    computerScore++;
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    console.log("You win! Paper beats rock.");
    humanScore++;
  } else if (computerChoice == "paper" && humanChoice == "rock") {
    console.log("You lose! Paper beats rock.");
    computerScore++;
  } else if (computerChoice == humanChoice) {
    console.log("Draw! Go another round.");
  } else {
    console.log("Invalid user input");
  }
}

function playGame() {
  let humanSelection;
  let computerSelection;

  for (let iRound = 0; iRound < 5; iRound++) {
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }

  if (humanScore > computerScore) {
    console.log("Congratulations! You won!");
  } else {
    console.log("You lose. Better luck next time.");
  }
}

playGame();
