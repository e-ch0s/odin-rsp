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
    if (humanChoice === computerChoice) {
        console.log("Tie!");
    }
    else if (humanChoice === "rock") {
        if (computerChoice === "paper") {
            console.log("You lose! Paper beats rock!");
            ++computerScore;
        }
        else {
            console.log("You win. Rock beats scissors!")
            ++humanScore;
        }
    }
    else if (humanChoice === "scissors") {
        if (computerChoice === "rock") {
            console.log("You lose! Rock beats scissors!");
            ++computerScore;
        }
        else {
            console.log("You win! Scissors beats paper!");
            ++humanScore;
        }
    }
    else {
        if (computerChoice === "scissors") {
            console.log("You lose! Scissors beat paper!");
            ++computerScore;
        }
        else {
            console.log("You win! Paper beats rock!");
            ++humanScore;
        }
    }
}

function playGame() {
    for (let i = 0; i < 5; ++i) {
        playRound(getHumanChoice().toLowerCase(), getComputerChoice());
        console.log(humanScore);
        console.log(computerScore);
    }
    if (humanScore > computerScore) {
        console.log("Human wins!")
    }
    else {
        console.log("Computer wins!");
    }
}

playGame();
