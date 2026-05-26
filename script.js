const partyButton = document.querySelector("#partyButton");
const openLetter = document.querySelector("#openLetter");
const hiddenMessage = document.querySelector("#hiddenMessage");

const heartColors = ["#ef5da8", "#ff6f91", "#ffe7a8", "#b9f3df", "#d9c6ff"];

function makeHeart(x, y) {
  const heart = document.createElement("span");
  const angle = Math.random() * Math.PI * 2;
  const distance = 70 + Math.random() * 120;

  heart.className = "heart";
  heart.textContent = "\u2665";
  heart.style.setProperty("--x", `${x}px`);
  heart.style.setProperty("--y", `${y}px`);
  heart.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
  heart.style.setProperty("--dy", `${Math.sin(angle) * distance - 90}px`);
  heart.style.setProperty("--r", `${Math.random() * 120 - 60}deg`);
  heart.style.setProperty("--s", `${18 + Math.random() * 18}px`);
  heart.style.setProperty("--c", heartColors[Math.floor(Math.random() * heartColors.length)]);

  document.body.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove(), { once: true });
}

function burstFromElement(element, amount = 26) {
  const rect = element.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  for (let index = 0; index < amount; index += 1) {
    window.setTimeout(() => makeHeart(x, y), index * 22);
  }
}

partyButton.addEventListener("click", () => {
  burstFromElement(partyButton, 30);
});

openLetter.addEventListener("click", () => {
  const isOpen = openLetter.classList.toggle("open");
  hiddenMessage.classList.toggle("show", isOpen);
  openLetter.setAttribute("aria-expanded", String(isOpen));
  burstFromElement(openLetter, isOpen ? 22 : 10);
});

window.addEventListener("load", () => {
  window.setTimeout(() => burstFromElement(document.querySelector(".hero-photo-wrap"), 18), 450);
});
