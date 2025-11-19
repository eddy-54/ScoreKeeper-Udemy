// const P1display = document.querySelector("#P1display");
// const P2display = document.querySelector("#P2display");
// const P1button = document.querySelector("#P1button");
// const P2button = document.querySelector("#P2button");
const reset = document.querySelector("#reset");
const limit = document.querySelector("#limit");

const p1 = {
  score: 0,
  display: document.querySelector("#P1display"),
  button: document.querySelector("#P1button"),
};
const p2 = {
  score: 0,
  display: document.querySelector("#P2display"),
  button: document.querySelector("#P2button"),
};

// let P1score = 0;
// let P2score = 0;
let maxScore = 3;
let isGameOver = false;
function updateScore(player, opponent) {
  if (isGameOver == false) {
    player.score += 1;
    if (player.score == maxScore) {
      isGameOver = true;
      player.display.classList.add("winner");
      opponent.display.classList.add("looser");
    }
    player.display.textContent = player.score;
    // opponent.display.textContent = player.score;
  }
}
p1.button.addEventListener("click", function () {
  updateScore(p1,p2)
  // if (isGameOver == false) {
  //   p1.score += 1;
  //   if (P1score == maxScore) {
  //     isGameOver = true;
  //     P1display.classList.add("winner");
  //     P2display.classList.add("looser");
  //   }
  //   P1display.textContent = P1score;
  //   // P1display.textContent= Number(P1display.textContent) + 1
  // }
});
p2.button.addEventListener("click", function () {
  updateScore(p2,p1)
  // if (isGameOver == false) {
  //   P2score += 1;
  //   if (P2score == maxScore) {
  //     isGameOver = true;
  //     P2display.classList.add("winner");
  //     P1display.classList.add("looser");
  //   }
  //   P2display.textContent = P2score;
  //   // P1display.textContent= Number(P1display.textContent) + 1
  // }
});
limit.addEventListener("change", function () {
  maxScore = parseInt(this.value);
  resetScore();
});
reset.addEventListener("click", resetScore);
function resetScore() {
  for(p of [p1,p2]){
  p.score = 0;
  p.score = 0;
  p1.display.textContent = p.score;
  p2.display.textContent = p.score;
  p1.display.classList.remove("winner", "looser");
  p2.display.classList.remove("looser", "winner");
  isGameOver = false;
  }
}
