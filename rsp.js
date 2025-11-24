function getComputerChoice() {
    const computerChoice = Math.floor(Math.random() * 3) + 1;
    if (computerChoice === 1) {
        return "rock";
    }
    else if (computerChoice === 2) {
        return "scissors";
    }
    return "paper";
}

function getHumanChoice() {
    return prompt("Enter choice:")
}

let humanScore = 0;

let computerScore = 0;



function playRound(humanChoice, computerChoice) {
    const message = document.querySelector(".message");
    const uiHumanScore = document.querySelector(".humanScore");
    const uiComputerScore = document.querySelector(".computerScore");
    const winner = document.querySelector(".winner");
    if (humanChoice === computerChoice) {
        message.textContent = "Tie";
    }
    else if (humanChoice === "rock") {
        if (computerChoice === "paper") {
            message.textContent = "You lose! Paper beats rock!";
            ++computerScore;
        }
        else {
            message.textContent = "You win. Rock beats scissors!";
            ++humanScore;
        }
    }
    else if (humanChoice === "scissors") {
        if (computerChoice === "rock") {
            message.textContent = "You lose! Rock beats scissors!";
            ++computerScore;
        }
        else {
            message.textContent = "You win! Scissors beats paper!";
            ++humanScore;
        }
    }
    else {
        if (computerChoice === "scissors") {
            message.textContent = "You lose! Scissors beat paper!";
            ++computerScore;
        }
        else {
            message.textContent = "You win! Paper beats rock!";
            ++humanScore;
        }
    }
    uiHumanScore.textContent = humanScore;
    uiComputerScore.textContent = computerScore;
    if (humanScore === 5) {
        winner.textContent = "Human wins!";
    }
    else if (computerScore === 5) {
        winner.textContent = "Computer wins!";
    }
}

const options = document.querySelector(".options");

options.addEventListener("click", (event) => {
    const choice = event.target.textContent;
    playRound(choice, getComputerChoice());

});