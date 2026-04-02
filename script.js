let input = document.querySelector("#input");
let check = document.querySelector('#check');
let result = document.querySelector('#result');
let attemptsText = document.querySelector('#attempts');
let reset = document.querySelector('#reset');

let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

check.addEventListener('click', () => {
    let guess = Number(input.value);

    if (guess === 0) {
        result.innerText = "Please enter a number";
        return;
    }
    attempts++;
    attemptsText.innerText = `Attempts: ${attempts}`;

    if (guess === randomNumber) {
        result.innerText = "Correct 🎉"
    } else if (guess > randomNumber) {
        result.innerText = "Too High 🔼"
    } else {
        result.innerText = "Too Low 🔽"
    }

    input.value = "";
});

reset.addEventListener('click', () => {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    attemptsText.innerText = "Attempts: 0";
    result.innerText = "Start guessing 👇";
    input.value = "";
});

