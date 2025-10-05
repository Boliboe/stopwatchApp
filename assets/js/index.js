let hours = 0,
    minutes = 0,
    seconds = 0,
    milliseconds = 0;

let timer = null;
let isRunning = false;


const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const themeToggle = document.getElementById("theme-toggle");
const lapsList = document.getElementById("laps");

// Start button
startBtn.addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(runStopwatch, 10);
  }
});

// Stop button
stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
});

// Reset button
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  hours = minutes = seconds = milliseconds = 0;
  lapsList.innerHTML = "";
  updateDisplay();
});

// Lap button
lapBtn.addEventListener("click", () => {
  if (isRunning) {
    const lapTime = display.textContent;
    const li = document.createElement("li");
    li.textContent = `Lap ${lapsList.children.length + 1}: ${lapTime}`;
    lapsList.prepend(li); // newest lap on top
  }
});

// Theme toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = 
    document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Stopwatch function
function runStopwatch() {
  milliseconds += 10;
  if (milliseconds === 1000) {
    milliseconds = 0;
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
    }
  }
  updateDisplay();
}

// Update the time 
function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let ms = milliseconds < 100 ? 
           (milliseconds < 10 ? "00" + milliseconds : "0" + milliseconds)
           : milliseconds;
  display.textContent = `${h}:${m}:${s}.${ms.toString().slice(0, 2)}`;
}