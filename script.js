document.addEventListener("DOMContentLoaded", () => {

  /* ===============================
     CARD + MUSIC LOGIC
  ================================ */
  let index = 0;
const cards = document.querySelectorAll(".card");

// 🎵 Audio elements
const music = document.getElementById("bgMusic");
const finalSong = document.getElementById("finalSong");

// 🔒 Guard so bg music starts only once
let bgStarted = false;

  function next() {
  if (index >= cards.length - 1) return;

  cards[index].classList.remove("active");
  index++;
  cards[index].classList.add("active");

  // 🎵 Start background music ONLY on first tap
  if (index === 1 && music && !bgStarted) {
    bgStarted = true;

    music.currentTime = 0;
    music.volume = 0.25; // non-zero, audible
    const playPromise = music.play();

    if (playPromise !== undefined) {
      playPromise.catch(() => {
        console.log("Audio blocked until user gesture");
      });
    }
  }
}




  window.next = next;
  window.openGift = function () {
  next();

  // ⏸ Stop background music
  if (music) {
    music.pause();
  }

  // 🎶 Play final song
  if (finalSong) {
    finalSong.currentTime = 0;
    finalSong.volume = 1;
    finalSong.play().catch(() => {});
  }
};

  /* ===============================
     ❄️ SNOW ANIMATION (CANVAS)
  ================================ */
  const canvas = document.getElementById("snow");
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const snowflakes = [];
  const SNOW_COUNT = 120;

  for (let i = 0; i < SNOW_COUNT; i++) {
    snowflakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,
      speed: Math.random() * 1 + 0.5
    });
  }

  function drawSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    ctx.beginPath();

    for (const flake of snowflakes) {
      ctx.moveTo(flake.x, flake.y);
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    }

    ctx.fill();
    updateSnow();
  }

  function updateSnow() {
    for (const flake of snowflakes) {
      flake.y += flake.speed;
      flake.x += Math.sin(flake.y * 0.01) * 0.3;

      if (flake.y > canvas.height) {
        flake.y = -5;
        flake.x = Math.random() * canvas.width;
      }
    }
  }

  function animateSnow() {
    drawSnow();
    requestAnimationFrame(animateSnow);
  }

  animateSnow();

});
