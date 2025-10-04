// Initializing the variables of time
let hours = 0;
let minutes = 0; 
let seconds = 0;
let milliseconds = 0;
let timer = null;

// Getting the DOM
const display = document.getElementById("display");
    const startBtn = document.getElementById("startBtn");
    const stopBtn = document.getElementById("stopBtn");
    const resetBtn = document.getElementById("resetBtn");
    const lapBtn = document.getElementById("lapBtn");
    const themeBtn = document.getElementById("themeBtn");
    const lapsList = document.getElementById("laps");

   // To arrange the formating of the stopwatch
    function updateDisplay(){
      let h;
      if (hours < 10){
        h = "0" + hours;
      } else {
        h = hours;
      }


      let m;
      if (minutes < 10) {
        m = "0" + minutes;
      } else {
        m = minutes;
      }

      let s;
      if (seconds < 10) {
        s = "0" + seconds;
      } else {
        s = seconds;
      }

      let ms;
      if (milliseconds < 10) {
        ms = "00" + milliseconds;
      } else if (milliseconds < 100) {
        ms = "0" + milliseconds;
      } else {
        ms = milliseconds;
      }

      display.textContent = `${h}:${m}:${s}:${ms}`

    }

function startTimer() {
      // To initialize the timer and increment 
      if (timer !== null) return; 
      timer = setInterval(() => {
        milliseconds += 10;
        if (milliseconds >= 1000) {
          milliseconds = 0;
          seconds++;
        }
        if (seconds === 60) {
          seconds = 0;
          minutes++;
        }
        if (minutes === 60) {
          minutes = 0;
          hours++;
        }
        updateDisplay();
      }, 10);
    }

    function stopTimer() {
      clearInterval(timer);
      timer = null;
    }

    function resetTimer() {
      stopTimer();
      hours = minutes = seconds = milliseconds = 0;
      updateDisplay();
      lapsList.innerHTML = "";
    }

    function addLap() {
      if (timer === null) return;
      const li = document.createElement("li");
      li.textContent = display.textContent;
      lapsList.appendChild(li);
    }

    function toggleTheme() {
      document.body.classList.toggle("light");
      themeBtn.textContent = document.body.classList.contains("light") ? "🌞" : "🌙";
    }

    startBtn.addEventListener("click", startTimer);
    stopBtn.addEventListener("click", stopTimer);
    resetBtn.addEventListener("click", resetTimer);
    lapBtn.addEventListener("click", addLap);
    themeBtn.addEventListener("click", toggleTheme);

    updateDisplay();