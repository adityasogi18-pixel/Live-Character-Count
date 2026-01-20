const textArea = document.getElementById("textInput");
const countDisplay = document.getElementById("charCount");

textArea.addEventListener("input", () => {
    countDisplay.textContent = textArea.value.length;
});
