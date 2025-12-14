const line = document.querySelector(".glow-line");

let offset = 0;

function animateLine() {
  offset += 0.5;
  line.style.backgroundPosition = `${offset}px 0`;
  requestAnimationFrame(animateLine);
}

animateLine();
