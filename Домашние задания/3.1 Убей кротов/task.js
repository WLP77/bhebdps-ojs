let deadCount = 0;
let lostCount = 0;

const deadElement = document.getElementById('dead');
const lostElement = document.getElementById('lost');

function getHole(index) {
  return document.getElementById(`hole${index}`);
}

function resetGame() {
  deadCount = 0;
  lostCount = 0;
  deadElement.textContent = deadCount;
  lostElement.textContent = lostCount;
}

for (let i = 1; i <= 9; i += 1) {
  const hole = getHole(i);

  hole.addEventListener('click', function () {
    if (hole.classList.contains('hole_has-mole')) {
      deadCount += 1;
      deadElement.textContent = deadCount;
    } else {
      lostCount += 1;
      lostElement.textContent = lostCount;
    }

    if (deadCount === 10) {
      alert('Победа!');
      resetGame();
    } else if (lostCount === 5) {
      alert('Игра окончена!');
      resetGame();
    }
  });
}
