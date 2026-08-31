// COGS 3 Dice Game - Alaa Naif

// Global variables
var die1, die2, dieSum, balance, banner, outcome, die1Name, die2Name, numRolls;
var wins, losses, draws;
balance = 0;
var die1Image = new Image();
var die2Image = new Image();


function rollDice() {
    die1 = Math.floor(Math.random() * 6) + 1;
    die2 = Math.floor(Math.random() * 6) + 1;
    dieSum = die1 + die2;

    // set the dice images based on the roll
    die1Image = document.querySelectorAll("img")[0];
    die1Name = "images/dice" + die1 + ".png";
    die1Image.setAttribute("src", die1Name);

    die2Image = document.querySelectorAll("img")[1];
    die2Name = "images/dice" + die2 + ".png";
    die2Image.setAttribute("src", die2Name);
}


function whoWon() {
    if (dieSum <= 5) {
        outcome = "You lose, please pay me 5 dollars.";
        balance -= 5;
        losses = losses + 1;
    } else if (dieSum >= 9) {
        outcome = "You win, I pay you 5 dollars.";
        balance += 5;
        wins = wins + 1;
    } else {
        outcome = "Its a draw, nobody wins or loses.";
        draws = draws + 1;
    }
}


function letsPlay() {
    // Reset the counters at the start of each play session
    balance = 0;
    wins = 0;
    losses = 0;
    draws = 0;

    // Ask the user how many times to roll the dice
    numRolls = parseInt(prompt("How many times do you want to roll the dice?"));

    // If the user cancels or enters junk, stop and show a message
    if (isNaN(numRolls) || numRolls < 1) {
        document.querySelector("h3").innerHTML = "Please enter a valid number of rolls!";
        return;
    }

    // Play the game numRolls times using a for loop
    for (var i = 0; i < numRolls; i++) {
        rollDice();
        whoWon();
    }

    // Report the last roll plus a running summary of everything
    banner = die1 + " + " + die2 + " is: " + dieSum;
    var summary = "After " + numRolls + " rolls: " + wins + " wins, " + losses + " losses, " + draws + " draws.";
    var balanceMsg = "Final balance: $" + balance;

    document.querySelector("h3").innerHTML = banner + "<br>" + outcome + "<br><br>" + summary + "<br>" + balanceMsg;
}
