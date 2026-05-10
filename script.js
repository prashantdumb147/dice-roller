let rollCount = 0;

function rollDice() {
  const dice = document.getElementById("dice");
  const result = document.getElementById("result");
  const rollCountText = document.getElementById("rollCount");
  const lastNumberText = document.getElementById("lastNumber");

  const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

  dice.classList.add("roll-animation");
  result.innerText = "Rolling... 🎲";

  setTimeout(() => {
    const randomNumber = Math.floor(Math.random() * 6) + 1;

    dice.innerText = diceFaces[randomNumber - 1];
    result.innerText = `You rolled ${randomNumber}!`;

    rollCount++;
    rollCountText.innerText = rollCount;
    lastNumberText.innerText = randomNumber;

    dice.classList.remove("roll-animation");

    if (randomNumber === 6) {
      result.innerText = "Wow! You got 6! 🎉";
    } else if (randomNumber === 1) {
      result.innerText = "Oops! You got 1 😅";
    }
  }, 600);
}