const paletteBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");

paletteContainer.addEventListener("click", (e) => {
  const colorBox = e.target.closest(".color-box");
  if (!colorBox) return;
  const hexvalue = colorBox.querySelector(".hex-value").textContent;
  const copyBtn = colorBox.querySelector(".copy-btn");
  navigator.clipboard
    .writeText(hexvalue)
    .then(() => showCopySuccess(copyBtn))
    .catch((err) => console.log(err));
});
function showCopySuccess(copyBtn) {
  copyBtn.classList.remove("far", "fa-copy");
  copyBtn.classList.add("fas", "fa-check");
  copyBtn.style.color = "#48bb78";
  setTimeout(() => {
    copyBtn.classList.remove("fas", "fa-check");
    copyBtn.classList.add("far", "fa-copy");
    copyBtn.style.color = "";
  }, 1000);
}
paletteBtn.addEventListener("click", () => {
  const icon = document.querySelector("i");
  icon.classList.add("fa-spin");
  setTimeout(() => {
    icon.classList.remove("fa-spin");
    icon.classList.add("fas fa-sync-alt");
  }, 800);
  getPaletteColors();
});

function getPaletteColors() {
  colors = [];
  for (let i = 0; i < 5; i++) {
    colors.push(colorPalette());
  }
  updateUi(colors);
}
function colorPalette() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
function updateUi(colors) {
  const colorBox = document.querySelectorAll(".color-box");
  colorBox.forEach((box, index) => {
    const color = colors[index];
    const colorDiv = box.querySelector(".color");
    const hexvalue = box.querySelector(".hex-value");
    colorDiv.style.backgroundColor = color;
    hexvalue.textContent = color;
  });
}
