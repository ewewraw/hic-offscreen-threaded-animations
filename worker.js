// Draws ElementImage snapshots received from the main thread.
let ctx;
let image;
let loopRunning = false;

onmessage = ({ data }) => {
  if (data.canvas) {
    ctx = data.canvas.getContext("2d");
    if (data.mode === "worker-animates") requestAnimationFrame(loop);
  }
  if (data.image) {
    image?.close();
    image = data.image;
    if (!loopRunning) draw(0);
  }
};

function draw(x) {
  ctx.reset();
  if (image) ctx.drawElementImage(image, x, 0, { preserveElementGeometry: true });
}

// Canvas 2: the worker animates the snapshot itself, independently of the main thread.
function loop(time) {
  loopRunning = true;
  draw(125 + 125 * Math.sin(time / 320));
  requestAnimationFrame(loop);
}
