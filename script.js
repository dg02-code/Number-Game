let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let maxAttempts = 5;
let gameOver = false;

function checkGuess() {

    if (gameOver) return;

    let input = document.getElementById("guess").value;
    let guess = Number(input);

    if (input === "" || guess < 1 || guess > 100) {
        document.getElementById("message").innerText =
            "Enter a number between 1 and 100!";
        return;
    }

    attempts++;

    document.getElementById("attempts").innerText = attempts;

    if (guess === secretNumber) {
        document.getElementById("message").innerText =
            "🎉 Congratulations! You Won!";
        document.getElementById("hint").innerText =
            "🏆 You solved the puzzle!";
        gameOver = true;
    }

    else if (attempts === maxAttempts) {
        document.getElementById("message").innerText =
            "Game Over! Number was " + secretNumber;
        document.getElementById("hint").innerText =
            "Better luck next time!";
        gameOver = true;
    }

    else if (guess < secretNumber) {

    if (secretNumber - guess <= 10) {
        document.getElementById("message").innerText =
            "🔥 Slightly Higher! You are very close!";
    } else {
        document.getElementById("message").innerText =
            "⬆️ Too Low! Try a higher number.";
    }

}

else {

    if (guess - secretNumber <= 10) {
        document.getElementById("message").innerText =
            "🔥 Slightly Lower! You are very close!";
    } else {
        document.getElementById("message").innerText =
            "⬇️ Too High! Try a lower number.";
    }

}
    if (!gameOver) {

    let hint = "";

    if (attempts === 1) {
        hint = secretNumber > 50
            ? "🧩 Clue 1: My number is greater than 50!"
            : "🧩 Clue 1: My number is less than or equal to 50!";
    }

    else if (attempts === 2) {
        hint = secretNumber % 2 === 0
            ? "🔍 Clue 2: I am an EVEN number!"
            : "🔍 Clue 2: I am an ODD number!";
    }

    else if (attempts === 3) {
        hint = "💡 Clue 3: My number is between " +
            (Math.floor((secretNumber - 1) / 10) * 10 + 1) +
            " and " +
            (Math.floor((secretNumber - 1) / 10) * 10 + 10) + "!";
    }

    else if (attempts === 4) {
        hint = "🎯 Clue 4: My number is " +
            (secretNumber % 5 === 0
            ? "divisible by 5!"
            : "NOT divisible by 5!");
    }

    document.getElementById("hint").innerText = hint;
}

    document.getElementById("guess").value = "";
}

function restartGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    gameOver = false;

    document.getElementById("attempts").innerText = 0;
    document.getElementById("message").innerText =
        "Let's start playing!";

    document.getElementById("hint").innerText =
        "💡 Hint: Find the secret number!";

    document.getElementById("guess").value = "";
}