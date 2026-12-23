const compliments = [
  "Your laugh could make even a Monday feel less Monday-ish.",
  "You have the kind of smile that makes a room feel warmer.",
  "Talking with you has a way of becoming the best part of an ordinary day.",
  "You're effortlessly lovely—and yes, your friend may be a tiny bit biased."
];

const complimentText = document.getElementById("complimentText");
const complimentButton = document.getElementById("complimentButton");
let complimentIndex = 0;

complimentButton.addEventListener("click", () => {
  complimentIndex = (complimentIndex + 1) % compliments.length;
  complimentText.textContent = compliments[complimentIndex];
});
