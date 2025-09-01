let progressStart = 0;
let progressEnd = 65;
let speed = 20;

let progressCircle = document.getElementById("progressCircle");
let progressText = document.getElementById("progressText");

let progress = setInterval(() => {
  progressStart++;
  progressText.textContent = `${progressStart}%`;

  progressCircle.style.background = `conic-gradient(
        #ff6a00 ${progressStart * 3.6}deg,
        #ff00d4 ${progressStart * 3.6}deg,
        #333 0deg
      )`;

  if (progressStart >= progressEnd) {
    clearInterval(progress);
  }
}, speed);
