const choices = ["rock", "paper", "scissors"];

let playerChoice = document.querySelector(".playerSelects");
let computerChoices = document.querySelector(".computerSelects");
let displayResult = document.querySelector(".result");

let rock = document.querySelector(".rock");
let paper = document.querySelector(".paper");
let scissors = document.querySelector(".scissors");

let playerWins = 0;
let compWins = 0;

let playerS = document.querySelector(".playerScore");
let computerS = document.querySelector(".computerScore");

function getComputerChoice() {
    let rand = Math.floor(Math.random() * choices.length);
    return choices[rand];
}

rock.addEventListener("click", () => playGame("rock"));
paper.addEventListener("click", () => playGame("paper"));
scissors.addEventListener("click", () => playGame("scissors"));

function playGame(player) {
    let computerChoice = getComputerChoice();

    playerChoice.textContent = "Player: " + player;
    computerChoices.textContent = "Computer: " + computerChoice;

    checkresult(player, computerChoice);

    setTimeout(() => {
        playerChoice.textContent = "Player: ";
        computerChoices.textContent = "Computer: ";
    }, 1000);
}

function checkresult(player, computer) {
    if (player === computer) {
        displayResult.textContent = "It's a tie!";
    } 
    else if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        displayResult.textContent = "Player Wins";
        playerWins++;
        playerS.textContent = "Player Score: " + playerWins;
    } 
    else {
        displayResult.textContent = "Computer Wins";
        compWins++;
        computerS.textContent = "Computer Score: " + compWins;
    }
}