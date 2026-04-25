const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
ctx.strokeStyle = "skyblue";
ctx.lineWidth = 2;

let currentLevel = 1;
function drawH(x, y, size) {
  const half = size / 2;
  ctx.beginPath();
  ctx.moveTo(x - half, y - half);
  ctx.lineTo(x - half, y + half);
  ctx.moveTo(x + half, y - half);
  ctx.lineTo(x + half, y + half);
  ctx.moveTo(x - half, y);
  ctx.lineTo(x + half, y);
  ctx.stroke();
}

function drawFractalH(x, y, size, level) {
  if (level === 0) return;
  drawH(x, y, size);
  const newSize = size / 2;
  drawFractalH(x - newSize, y - newSize, newSize, level - 1);
  drawFractalH(x + newSize, y - newSize, newSize, level - 1);
  drawFractalH(x - newSize, y + newSize, newSize, level - 1);
  drawFractalH(x + newSize, y + newSize, newSize, level - 1);
}

function redraw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const baseSize = 300;
  drawFractalH(canvas.width / 2, canvas.height / 2, baseSize, currentLevel);
  document.getElementById("levelDisplay").textContent =
    "Level: " + currentLevel;
}

document.getElementById("increase").onclick = () => {
  if (currentLevel < 6) currentLevel++;
  redraw();
};
document.getElementById("decrease").onclick = () => {
  if (currentLevel > 1) currentLevel--;
  redraw();
};

redraw();
