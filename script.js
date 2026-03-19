console.log("connected");

// get all question blocks
let blocks = document.querySelectorAll(".question-block");

// handle button clicks
blocks.forEach(block => {
  let buttons = block.querySelectorAll(".answer-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {

      // remove selected from all
      buttons.forEach(btn => btn.classList.remove("selected"));

      // add selected to clicked
      button.classList.add("selected");

      // store answer
      block.dataset.answer = button.dataset.value;
    });
  });
});

// result button
document.getElementById("submit-btn").addEventListener("click", displayResult);

function displayResult() {
  let lion = 0;
  let dolphin = 0;

  blocks.forEach(block => {
    let answer = block.dataset.answer;

    if (answer === "lion") lion++;
    if (answer === "dolphin") dolphin++;
  });

  let result = "";

  if (lion > dolphin) {
    result = "You are a LION 🦁";
  } else {
    result = "You are a DOLPHIN 🐬";
  }

  document.getElementById("result-container").textContent = result;
}