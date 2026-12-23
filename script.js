const flirts = [
  "Your smile has absolutely no business being that distracting.",
  "You make being charming look annoyingly effortless.",
  "I was going to send a clever line, but then I remembered you already have enough reasons to smile.",
  "If your reels are as funny as your replies, this exchange is going to be dangerous. 😌",
  "You're a very good friend. Suspiciously easy to have a tiny crush on, though. 😉"
];

const flirtLine = document.getElementById("flirtLine");
const flirtButton = document.getElementById("flirtButton");
let flirtIndex = 0;

flirtButton.addEventListener("click", () => {
  flirtIndex = (flirtIndex + 1) % flirts.length;
  flirtLine.textContent = flirts[flirtIndex];
});
