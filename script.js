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

function playRound(humanChoice, computerChoice) {
  humanChoice = typeof humanChoice == "string" && humanChoice.toLowerCase();
  let result;

  if (humanChoice == "rock" && computerChoice == "scissors") {
    result = "You win! Rock beats scissors.";
    humanScore++;
  } else if (computerChoice == "rock" && humanChoice == "scissors") {
    result = "You lose!  Rock beats scissors.";
    computerScore++;
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    result = "You win! Scissors beats paper.";
    humanScore++;
  } else if (computerChoice == "scissors" && humanChoice == "paper") {
    result = "You lose! Scissors beats paper.";
    computerScore++;
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    result = "You win! Paper beats rock.";
    humanScore++;
  } else if (computerChoice == "paper" && humanChoice == "rock") {
    result = "You lose! Paper beats rock.";
    computerScore++;
  } else if (computerChoice == humanChoice) {
    result = "Draw! Go another round.";
  } else {
    result = "Invalid user input";
  }

  return result;
}

function playGame() {
  let buttons = document.querySelectorAll(".choice");
  let score = document.querySelector("#score");
  let results = document.querySelector("#results");

  buttons.forEach((btn) =>
    btn.addEventListener("click", (e) => {
      if (humanScore < 5 && computerScore < 5) {
        results.textContent = playRound(
          e.target.textContent,
          getComputerChoice(),
        );
      }

      if (humanScore == 5 || computerScore == 5) {
        results.textContent =
          humanScore > computerScore
            ? "Congratulations! You won!"
            : "You lose. Better luck next time.";
      }
      score.textContent = `You: ${humanScore} Computer: ${computerScore}`;
    }),
  );
}

playGame();

let playBtn = document.querySelector("#play");
playBtn.addEventListener("click", () => window.location.reload());
