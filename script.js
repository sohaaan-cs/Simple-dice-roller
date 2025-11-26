const diceInput = document.getElementById("diceInput");
const myRoll = document.getElementById("myRoll");
const diceText = document.getElementById("diceText");
const diceImg = document.getElementById("diceImg");

function roll() {
  let dice = Number(diceInput.value);
  let values = [];
  let images = [];

  do {
    const value = Math.floor(Math.random() * 6) + 1;
    values.push(value);
    images.push(`<img src = "Pictures/${value}.png" alt = "Dice ${value}">`);
    dice -= 1;
  } while (dice > 0);

  diceText.textContent = `Dice: ${values.join(", ")}`
  diceImg.innerHTML = images.join("");
}
