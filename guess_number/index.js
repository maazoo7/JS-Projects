const startCount = 1;
const endCount = 100;
let winNumber;
let totalAttempts = 5;

startBtn = document.getElementById("startBtn");
restartBtn = document.getElementById("restartBtn");
submitBtn = document.getElementById("submitBtn");
outputMessage = document.getElementById("outputMessage");
yourGuess = document.getElementById("yourGuess");
totalLifes = document.getElementById("totalLifes");

startBtn.onclick = function () {
    if (!winNumber) {
        winNumber = Math.floor(Math.random() * (endCount - startCount) + startCount);
        totalLifes.textContent = totalAttempts
        console.log(winNumber)
    }
}

restartBtn.onclick = function () {
    if (winNumber) {
        winNumber = false;
        console.log(winNumber)
    }
}

submitBtn.onclick = function () {
    youGuessed = Number(yourGuess.value);
    winNumber = Number(winNumber);
    if (totalAttempts > 0) {
        if (youGuessed === winNumber) {
            outputMessage.textContent = `You won ! in ${totalAttempts} attempts`;
            totalLifes.textContent = totalAttempts;
        }
        else if (youGuessed > winNumber) {
            totalAttempts--;
            totalLifes.textContent = totalAttempts;
            outputMessage.textContent = `Please Guess Lower ! in ${totalAttempts} attempts`;
        }
        else if (youGuessed < winNumber) {
            totalAttempts--;
            totalLifes.textContent = totalAttempts;
            outputMessage.textContent = `Please Guess Higher ! in ${totalAttempts} attempts`;
        }
    }
    else {
        totalLifes.textContent = totalAttempts;
        outputMessage.textContent = `You lost the game ! in ${totalAttempts} attempts, The original number was ${winNumber}`;
    }
}




