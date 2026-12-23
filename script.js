const flirts = [
  "You make being charming look suspiciously effortless.",
  "Your smile has the sort of plot twist I would happily see coming.",
  "The algorithm recommends reels. I apparently recommend talking to you.",
  "You are a very good friend—and just a little unfairly easy to flirt with. 😉",
  "Your reel taste is an unexplored mystery. I volunteer as the very biased judge."
];

const flirtLine = document.getElementById("flirtLine");
const flirtButton = document.getElementById("flirtButton");
let flirtIndex = 0;

flirtButton.addEventListener("click", () => {
  flirtIndex = (flirtIndex + 1) % flirts.length;
  flirtLine.textContent = flirts[flirtIndex];
});

const starterOptions = [...document.querySelectorAll(".starter-option")];
const selectedMessage = document.getElementById("selectedMessage");
const copyOpener = document.getElementById("copyOpener");
const copyStatus = document.getElementById("copyStatus");

starterOptions.forEach(option => {
  option.addEventListener("click", () => {
    starterOptions.forEach(item => {
      const selected = item === option;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    selectedMessage.textContent = option.dataset.message;
    copyStatus.textContent = "";
  });
});

copyOpener.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(selectedMessage.textContent);
    copyStatus.textContent = "Copied—drop it in the DM if you like. ✨";
  } catch (error) {
    copyStatus.textContent = "Copy isn't available here—use the preview above as your opener.";
  }
});
