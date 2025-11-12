
let guessNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;
let gameWon = false;
let gameLost = false;
const MAX_ATTEMPTS = 4;

console.log("guessing number:", guessNumber);

function NumberGuess() {
  const guessInput = document.getElementById("guessInput");
  const feedback = document.getElementById("feedback");
  const hint = document.getElementById("hint");
  const guessValue = guessInput.value.trim();

  if (!guessValue) {
    feedback.textContent = "⚠️ Please enter a number!";
    feedback.className = "error";
    return;
  }

  const guess = parseInt(guessValue);

  if (isNaN(guess) || guess < 1 || guess > 10) {
    feedback.textContent = "⚠️ Please enter a valid number between 1 and 10 !";
    feedback.className = "error";
    return;
  }

  if (gameWon || gameLost) {
    feedback.textContent = gameWon 
      ? "🎉 You Win !" 
      : "💔 Game Over! No more guesses allowed.";
    feedback.className = gameWon ? "success" : "error";
    return;
  }

  attempts++;
  updateStats();

  if (guess < guessNumber) {
    feedback.textContent = "🔼 Go higher!";
    feedback.className = "hint";
    updateDifficultyLevel();
  } else if (guess > guessNumber) {
    feedback.textContent = "🔽 Go lower!";
    feedback.className = "hint";
    updateDifficultyLevel();

  } else {
    

    gameWon = true;
    feedback.textContent = `🎉 You won in ${attempts} attempt${attempts > 1 ? "s" : ""}!`;
    feedback.className = "success";
    hint.textContent = `The wining number is ${guessNumber}. Amazing job!`;
    
    const restartBtn = document.getElementById("restart");
    restartBtn.style.display = "block";
    
    guessInput.disabled = true;
    document.getElementById("guess").disabled = true;
    
    return;
  }

  if (attempts >= MAX_ATTEMPTS) {
    gameLost = true;
    feedback.textContent = `💔 Game Over! The number was ${guessNumber}`;
    feedback.className = "error";
    hint.textContent = `You had ${MAX_ATTEMPTS} attempts. Better luck next time!`;
    
    const restartBtn = document.getElementById("restart");
    restartBtn.style.display = "block";
    
    guessInput.disabled = true;
    document.getElementById("guess").disabled = true;
    
    return;
  }

  const diff = Math.abs(guess - guessNumber);
  if (diff <= 5) {
    hint.textContent = "🔥 You're very close!";
  } else if (diff <= 2) {
    hint.textContent = "🌡️ You're getting warmer...";
  } else if (diff <= guessNumber) {
    hint.textContent = "❄️ You're getting colder...";
  } else {
    hint.textContent = "🥶 Very far away!";
  }


  const remainingAttempts = MAX_ATTEMPTS - attempts;
  hint.textContent += ` (${remainingAttempts} attempt${remainingAttempts > 1 ? "s" : ""} left)`;


  guessInput.value = "";
  guessInput.focus();
}

function updateStats() {
  document.getElementById("attempts").textContent = attempts;
}

function updateDifficultyLevel() {
  const difficultySpan = document.getElementById("difficulty");
  if (attempts <= 3) {
    difficultySpan.textContent = "Easy";
    difficultySpan.style.color = "#28a745";
  } else if (attempts <= 7) {
    difficultySpan.textContent = "Medium";
    difficultySpan.style.color = "#ffc107";
  } else {
    difficultySpan.textContent = "Hard";
    difficultySpan.style.color = "#dc3545";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("guessInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      NumberGuess();
    }
  });
});
