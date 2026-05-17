function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
const colorHexContainer = document.querySelector("span.color");
const changeColrButton = document.querySelector("button.change-color");
changeColrButton.addEventListener("click", () => {
  const newColor = getRandomHexColor();
  colorHexContainer.textContent = newColor;
  document.body.style.backgroundColor = newColor;
});
