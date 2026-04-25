const canvas = document.getElementById('world');
const ctx = canvas.getContext('2d');

const gravityInput = document.getElementById('gravity');
const bounceInput = document.getElementById('bounce');
const trailInput = document.getElementById('trail');
const resetButton = document.getElementById('reset');

const particles = [];
let pointerDown = false;

const params = {
  gravity: Number(gravityInput.value),
  bounce: Number(bounceInput.value),
  drag: 0.996,
  maxParticles: 320,
};

function fitCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(canvas.clientWidth * dpr);
  canvas.height = Math.floor(canvas.clientHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function randomColor() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue} 95% 67%)`;
}

function spawn(x, y, amount = 6) {
  for (let i = 0; i < amount; i += 1) {
    if (particles.length >= params.maxParticles) {
      particles.shift();
    }

    const speed = Math.random() * 7 + 1;
    const angle = Math.random() * Math.PI * 2;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: Math.random() * 8 + 5,
      color: randomColor(),
    });
  }
}

function updateParticle(p) {
  p.vy += params.gravity;
  p.vx *= params.drag;
  p.vy *= params.drag;

  p.x += p.vx;
  p.y += p.vy;

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;

  if (p.x + p.radius > width) {
    p.x = width - p.radius;
    p.vx *= -params.bounce;
  } else if (p.x - p.radius < 0) {
    p.x = p.radius;
    p.vx *= -params.bounce;
  }

  if (p.y + p.radius > height) {
    p.y = height - p.radius;
    p.vy *= -params.bounce;

    if (Math.abs(p.vy) < 0.75) {
      p.vy = 0;
    }
  } else if (p.y - p.radius < 0) {
    p.y = p.radius;
    p.vy *= -params.bounce;
  }
}

function drawParticle(p) {
  const gradient = ctx.createRadialGradient(
    p.x - p.radius * 0.35,
    p.y - p.radius * 0.35,
    p.radius * 0.3,
    p.x,
    p.y,
    p.radius * 1.4,
  );

  gradient.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  gradient.addColorStop(0.45, p.color);
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0.25)');

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
  ctx.fill();
}

function frame() {
  if (trailInput.checked) {
    ctx.fillStyle = 'rgba(7, 11, 25, 0.24)';
  } else {
    ctx.fillStyle = '#070b19';
  }

  ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

  particles.forEach((particle) => {
    updateParticle(particle);
    drawParticle(particle);
  });

  requestAnimationFrame(frame);
}

canvas.addEventListener('pointerdown', (event) => {
  pointerDown = true;
  spawn(event.offsetX, event.offsetY, 14);
});

canvas.addEventListener('pointermove', (event) => {
  if (pointerDown) {
    spawn(event.offsetX, event.offsetY, 3);
  }
});

window.addEventListener('pointerup', () => {
  pointerDown = false;
});

canvas.addEventListener('click', (event) => {
  spawn(event.offsetX, event.offsetY, 10);
});

gravityInput.addEventListener('input', () => {
  params.gravity = Number(gravityInput.value);
});

bounceInput.addEventListener('input', () => {
  params.bounce = Number(bounceInput.value);
});

resetButton.addEventListener('click', () => {
  particles.length = 0;
});

window.addEventListener('resize', fitCanvas);
fitCanvas();
frame();
