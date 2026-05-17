const textInput = document.querySelector("input#name-input");
const output = document.querySelector("span#name-output");
const defaultName = "Anonymous";
output.textContent = defaultName;

textInput.addEventListener("input", (event) => {
  output.textContent = event.currentTarget.value.trim() || defaultName;
});
