/* ================= AUDIO ================= */
const blastSound = new Audio("blast.mp3");
blastSound.volume = 0.5;
blastSound.preload = "auto";

/* ================= SCREENS ================= */
const screen1 = document.getElementById("screen-1");
const screen2 = document.getElementById("screen-2");
const screen3 = document.getElementById("screen-3");
const screen4 = document.getElementById("screen-4");
const screen5 = document.getElementById("screen-5");
const screen6 = document.getElementById("screen-6");

/* ================= ELEMENTS ================= */
const openBtn = document.getElementById("openHeartBtn");
const loader = document.querySelector(".loader");
const progress = document.getElementById("progress");
const percent = document.getElementById("percent");
const warning = document.getElementById("warning");
const flash = document.getElementById("flash");

const cards = document.querySelectorAll(".card");
const seeMoreBtn = document.getElementById("seeMoreBtn");

const bears = document.querySelector(".bears");

/* STEP 5 BUTTONS */
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

/* ================= SCREEN 1 → SCREEN 2 ================= */
screen1.addEventListener("click", () => {
  screen1.classList.remove("active");
  screen2.classList.add("active");
});

/* ================= OPEN MY HEART (SCREEN 2) ================= */
openBtn.addEventListener("click", () => {

  /* 🔓 UNLOCK AUDIO */
  blastSound.muted = true;
  blastSound.play().then(() => {
    blastSound.pause();
    blastSound.currentTime = 0;
    blastSound.muted = false;
  }).catch(() => {});

  openBtn.style.display = "none";
  loader.classList.remove("hidden");

  let value = 0;

  function loadBar() {
    value++;
    progress.style.width = value + "%";
    percent.innerText = value + "%";

    let speed = value < 90 ? 40 : 150;

    if (value < 100) {
      setTimeout(loadBar, speed);
    } else {
      progress.classList.add("broken");

      blastSound.currentTime = 0;
      blastSound.play();

      flash.classList.add("active");

      setTimeout(() => {
        flash.classList.remove("active");
        loader.classList.add("hidden");
        warning.classList.remove("hidden");

        setTimeout(() => {
          screen2.classList.remove("active");
          screen3.classList.add("active");
        }, 2000);

      }, 600);
    }
  }

  loadBar();
});

/* ================= SCREEN 3: LOVE CARDS ================= */
let revealedCount = 0;

cards.forEach(card => {
  card.addEventListener("click", () => {
    if (card.classList.contains("revealed")) return;

    card.classList.add("revealed");
    card.innerText = card.dataset.text;
    revealedCount++;

    if (revealedCount === cards.length) {
      seeMoreBtn.classList.remove("hidden");
    }
  });
});

/* ================= SCREEN 3 → SCREEN 4 ================= */
seeMoreBtn.addEventListener("click", () => {
  screen3.classList.remove("active");
  screen4.classList.add("active");
});

/* ================= SCREEN 4: BEARS COME CLOSER ================= */
screen4.addEventListener("click", () => {

  if (bears.classList.contains("meet")) return;

  bears.classList.add("meet");

  setTimeout(() => {
    screen4.classList.remove("active");
    screen5.classList.add("active");
  }, 2200);
});

/* ================= SCREEN 5 → SCREEN 6 ================= */
document.getElementById("noteNextBtn").addEventListener("click", () => {
  screen5.classList.remove("active");
  screen6.classList.add("active");
});

/* ================= SCREEN 6: YES / NO ================= */
noBtn.addEventListener("mouseenter", moveNo);
noBtn.addEventListener("touchstart", moveNo);

function moveNo() {
  const container = document.querySelector(".choice-buttons");

  const c = container.getBoundingClientRect();
  const y = yesBtn.getBoundingClientRect();
  const n = noBtn.getBoundingClientRect();

  let x, yy, safe = false;

  while (!safe) {
    x = Math.random() * (c.width - n.width);
    yy = Math.random() * (c.height - n.height);

    const newNo = {
      left: c.left + x,
      right: c.left + x + n.width,
      top: c.top + yy,
      bottom: c.top + yy + n.height
    };

    const overlapYes =
      !(newNo.right < y.left ||
        newNo.left > y.right ||
        newNo.bottom < y.top ||
        newNo.top > y.bottom);

    if (!overlapYes) safe = true;
  }

  noBtn.style.transition = "transform 0.15s ease-out";
  noBtn.style.transform = `translate(${x}px, ${yy}px)`;
}

// const screen7 = document.getElementById("screen-7");

yesBtn.addEventListener("click", () => {
  screen6.classList.remove("active");
  screen7.classList.add("active");
});


/* ================= FINAL HAPPY ENDING ================= */

const screen7 = document.getElementById("screen-7");
const screen8 = document.getElementById("screen-8");

/* Click anywhere on Promise screen → Final screen */
screen7.addEventListener("click", () => {
  screen7.classList.remove("active");
  screen8.classList.add("active");
});

