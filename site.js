document.body.insertAdjacentHTML(
  "beforeend",
  '<footer><a href="mailto:laurachen1129@gmail.com">laurachen1129@gmail.com</a><a href="https://www.linkedin.com/in/huyu-chen">LinkedIn</a><a href="https://github.com/labot1129">GitHub</a></footer>',
);
const canvas = document.querySelector("canvas");
if (canvas) {
  function wave() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight,
      c = canvas.getContext("2d");
    canvas.width = w * 2;
    canvas.height = h * 2;
    c.scale(2, 2);
    for (let j = 0; j < 155; j++) {
      let t = j / 154;
      c.beginPath();
      for (let k = 0; k <= 460; k++) {
        let x = k / 460,
          y =
            0.52 +
            0.18 * Math.sin(x * 7 - 1.2 + t * 3.6) +
            0.11 * Math.cos(x * 11 + 1.4 - t * 3) +
            0.18 * (t - 0.5) +
            0.08 * Math.sin(6 * t + x * 5);
        c.lineTo(x * w, y * h);
      }
      c.strokeStyle =
        "rgba(128,76,39," + (0.34 + 0.35 * Math.cos(t * 6) ** 2) + ")";
      c.lineWidth = 0.52;
      c.stroke();
    }
  }
  new ResizeObserver(wave).observe(canvas);
}
