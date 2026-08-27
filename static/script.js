let inputs = document.querySelectorAll("input");
let attempts = 0;
let gameOver = false;
/* Move to next box */
inputs.forEach((input, i) => {
    input.oninput = function() {
        if (input.value && i < 3) {
            inputs[i + 1].focus();
        }
    };
    /* Backspace */
    input.onkeydown = function(event) {
        if (event.key == "Backspace" && input.value == "" && i > 0) {
            inputs[i - 1].value = "";
            inputs[i - 1].focus();
        }
    };
});
/* Enter to submit */
document.addEventListener("keydown", function(event) {
    if (event.key == "Enter") {
        checkCode();
    }
});
/* Check code */
function checkCode() {
    if (gameOver) {
        return;
    }
    let guess = "";
    inputs.forEach(input => {
        guess += input.value;
    });
    if (guess.length != 4) {
        document.getElementById("message").innerText =
            "Please enter all 4 digits.";
        return;
    }
    fetch("/check", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            guess: guess
        })
    })
    .then(response => response.json())
    .then(data => {
        attempts++;
        document.getElementById("count").innerText = attempts;
        let row = document.createElement("div");
        row.className = "row";
        for (let i = 0; i < 4; i++) {
            let tile = document.createElement("div");
            tile.className = "tile " + data.result[i];
            tile.innerText = guess[i];
            row.appendChild(tile);
        }
        document.getElementById("history").appendChild(row);
        /* Code cracked */
        if (data.result.every(x => x == "green")) {
            gameOver = true;
            document.getElementById("message").innerText =
                "Code cracked in " + attempts + " attempt(s)!";

        }
        /* 8 attempts used */
        else if (attempts == 8) {
            gameOver = true;
            document.getElementById("message").innerText =
                "Game over! The code was " + data.code + ".";

        }
        /* Clear input */
        inputs.forEach(input => input.value = "");
        if (!gameOver) {
            inputs[0].focus();
        }
        /* Bring game into view */
        document.getElementById("game").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}
/* New game */
function newGame() {
    fetch("/new");
    attempts = 0;
    gameOver = false;
    document.getElementById("count").innerText = "0";
    document.getElementById("history").innerHTML = "";
    document.getElementById("message").innerText = "";
    inputs.forEach(input => input.value = "");
    inputs[0].focus();
    document.getElementById("game").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}