
const swan = document.getElementById("flight");

let x = 100;
let y = 180;

let vx = 8;
let vy = 5;

let mouseX = null;
let mouseY = null;
let lastTime = 0;

// Swan speed
const maxSpeed = 100;
const cursorStrength = 100;

// Swan turning
let birdRotation = 0;
let targetRotation = 0;
let facing = 1;
let targetFacing = 1;

// Track cursor
window.addEventListener("mousemove", (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;
});

window.addEventListener("mouseleave", () => {
  mouseX = null;
  mouseY = null;
});

function animate(time) {
  if (!lastTime) lastTime = time;

  const dt = Math.min((time - lastTime) / 1000, 0.05);
  lastTime = time;

  const width = swan.offsetWidth;
  const height = swan.offsetHeight;

  // Cursor attraction
  if (mouseX !== null && mouseY !== null) {
    const centerX = x + width / 2;
    const centerY = y + height / 2;

    const dx = mouseX - centerX;
    const dy = mouseY - centerY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > 10) {
      const pull = Math.min(distance / 300, 1);

      vx += (dx / distance) * cursorStrength * pull * dt;
      vy += (dy / distance) * cursorStrength * pull * dt;
    }

    // Face EAST or WEST
    targetFacing = dx >= 0 ? 1 : -1;

    // Rotate up or down towards cursor
    targetRotation =
      Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI;
  }

  // Smooth rotation
  const turnSmoothness = Math.min(1, dt * 2.5);

  birdRotation +=
    (targetRotation - birdRotation) * turnSmoothness;

  // Smooth horizontal flip
  facing +=
    (targetFacing - facing) * Math.min(1, dt * 4);

  // Natural slowdown
  const friction = Math.pow(0.5, dt);

  vx *= friction;
  vy *= friction;

  // Limit speed
  const speed = Math.sqrt(vx * vx + vy * vy);

  if (speed > maxSpeed) {
    vx = (vx / speed) * maxSpeed;
    vy = (vy / speed) * maxSpeed;
  }

  // Move swan
  x += vx * dt;
  y += vy * dt;

  // Bounce off screen edges
  if (x <= 0) {
    x = 0;
    vx = Math.abs(vx);
  }

  if (x + width >= window.innerWidth) {
    x = window.innerWidth - width;
    vx = -Math.abs(vx);
  }

  if (y <= 0) {
    y = 0;
    vy = Math.abs(vy);
  }

  if (y + height >= window.innerHeight) {
    y = window.innerHeight - height;
    vy = -Math.abs(vy);
  }

  // Apply position, rotation and direction
  swan.style.transform = `
    translate(${x}px, ${y}px)
    scaleX(${facing})
    rotate(${birdRotation}deg)
  `;

  requestAnimationFrame(animate);
}

// Start at a random position
function start() {
  x = Math.random() * Math.max(
    0,
    window.innerWidth - swan.offsetWidth
  );

  y = Math.random() * Math.max(
    0,
    window.innerHeight - swan.offsetHeight
  );

  requestAnimationFrame(animate);
}

start();

swan.style.transform = "scaleX(-1)";
