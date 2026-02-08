console.log("Script loaded");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const gif = document.getElementById("gif");
const bgMusic = document.getElementById("bgMusic");
const surprise = document.getElementById("surprise");

let yesScale = 1;
let noScale = 1;

const noTexts = [
  "Are you sure? 🥺",
  "Think again 😏",
  "That hurts 💔",
  "Don’t do this to me 😭",
  "Okay now you’re lying 😤"
];

let noCount = 0;

// NO button logic
noBtn.onclick = () => {
  yesScale += 0.25;
  noScale -= 0.2;

  yesBtn.style.transform = `scale(${yesScale})`;
  noBtn.style.transform = `scale(${noScale})`;

  question.textContent = noTexts[noCount % noTexts.length];
  noCount++;

  if (noScale <= 0.25) {
    noBtn.style.display = "none";
  }
};

// YES button logic
yesBtn.onclick = () => {
  question.textContent = "I knew you’d say yes ❤️🥹";
  gif.src = "yes.gif";

  yesBtn.style.display = "none";
  noBtn.style.display = "none";

  bgMusic.volume = 0.6;
  bgMusic.play();

  surprise.style.display = "block";
};

// Surprise redirect
surprise.onclick = () => {
  window.location.href = "letters.html";
};
