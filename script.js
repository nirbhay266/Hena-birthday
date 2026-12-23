const flirts = [
  "You make being charming look suspiciously effortless.",
  "Your smile has the sort of plot twist I would happily see coming.",
  "The algorithm recommends reels. I apparently recommend talking to you.",
  "You are a very good friend—and just a little unfairly easy to flirt with. 😉",
  "A reel from you could improve the algorithm. A reply from you could improve my whole day."
];

const flirtLine = document.getElementById("flirtLine");
const flirtButton = document.getElementById("flirtButton");
let flirtIndex = 0;

flirtButton.addEventListener("click", () => {
  flirtIndex = (flirtIndex + 1) % flirts.length;
  flirtLine.textContent = flirts[flirtIndex];
});
