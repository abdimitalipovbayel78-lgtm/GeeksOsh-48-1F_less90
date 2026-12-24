const cells = document.querySelectorAll('.cell');
const timerDisplay = document.querySelector('#timer');
const scoreDisplay = document.querySelector('#score');
const startButton = document.querySelector('#start');
const messageDisplay = document.querySelector('#message');

let score = 0;
let timeLeft = 20;
let moleInterval = null;
let timerInterval = null;
let isPlaying = false;


function clearBoard() {
  cells.forEach((cell) => {
    cell.classList.remove('active');
    cell.textContent = '';
  });
}


function showRandomMole() {
  clearBoard();
  const randomIndex = Math.floor(Math.random() * cells.length);
  const currentCell = cells[randomIndex];

  currentCell.classList.add('active');
  currentCell.textContent = '🐹';
}


cells.forEach((cell) => {
  cell.addEventListener('click', () => {
    if (!isPlaying) return;

  
    if (cell.classList.contains('active')) {
      score++;
      scoreDisplay.textContent = score;
      messageDisplay.textContent = 'Попал! +1 очко';

    
      cell.classList.remove('active');
      cell.textContent = '';
    } else {
      messageDisplay.textContent = 'Мимо!';
    }
  });
});


function startGame() {
  if (isPlaying) return;

  isPlaying = true;
  score = 0;
  timeLeft = 20;

  scoreDisplay.textContent = score;
  timerDisplay.textContent = timeLeft;
  messageDisplay.textContent = 'Лови кротов!';
  startButton.disabled = true; 

  showRandomMole();


  moleInterval = setInterval(showRandomMole, 1000);


  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}


function endGame() {
  clearInterval(moleInterval);
  clearInterval(timerInterval);
  clearBoard();

  isPlaying = false;
  startButton.disabled = false; 
  startButton.textContent = 'Сыграть ещё раз';
  messageDisplay.textContent = `Игра окончена! Твой результат: ${score}`;
}

startButton.addEventListener('click', startGame);