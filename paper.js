// How paper behaves: tabs that lift and tear, stickers that peel and land.

const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Moves numbers toward their targets with a little bounce, then stops.
// It counts time, not frames, so it feels the same on every monitor.
function spring(values, draw, pull = 0.17, slow = 0.7) {
  const goal = { ...values }, speed = {};
  let running = false, before = 0;
  function tick() { // one 60th of a second
    let moving = false;
    for (const k in values) {
      speed[k] = ((speed[k] || 0) + (goal[k] - values[k]) * pull) * slow;
      values[k] += speed[k];
      if (Math.abs(speed[k]) > 0.0008 || Math.abs(goal[k] - values[k]) > 0.0008) moving = true;
      else { values[k] = goal[k]; speed[k] = 0; }
    }
    return moving;
  }
  function frame(now) {
    let moving = true, due = Math.min(90, Math.floor((now - before) / (1000 / 60)));
    before += due * (1000 / 60);
    if (now - before > 500) before = now;
    while (due-- > 0 && (moving = tick()));
    draw(values, moving);
    if (moving) requestAnimationFrame(frame);
    else running = false;
  }
  return (next) => {
    Object.assign(goal, next);
    if (calm.matches) { Object.assign(values, goal); draw(values, false); return; }
    if (!running) { running = true; before = performance.now() - 17; requestAnimationFrame(frame); }
  };
}

const wait = (ms) => new Promise((done) => setTimeout(done, ms));

/* ---------- Tabs ---------- */

// The tab is cut into 8 strips, each hanging from the one above, so it curls like paper.
function tabHTML(key, project, taped) {
  const label = (i) => `<span class="label" style="--i:${i}"><b>${project.name}</b><small>${project.role}</small></span>`;
  let strips = "";
  for (let i = 7; i >= 0; i--) strips = `<span class="slice"><span class="face">${label(i)}</span>${strips}</span>`;
  const flat = `<span class="face flat">${label(0)}</span>`; // one clean sheet while nothing moves
  const spoken = `${project.name}, ${project.role}${taped ? ", already viewed" : ""}`.replace(/"/g, "&quot;");
  return `<li${taped ? ' class="taped"' : ""}><span class="stub"></span>
    <a class="tab" href="#${key}" data-key="${key}" aria-label="${spoken}"><span class="paper" aria-hidden="true">${flat}${strips}</span></a></li>`;
}

function liveTab(tab) {
  const to = spring({ lift: 0, ry: 0, rz: 0 }, (v, moving) => {
    tab.classList.toggle("live", moving || v.lift > 0.001);
    tab.style.setProperty("--lift", v.lift.toFixed(4));
    tab.style.setProperty("--ry", v.ry.toFixed(2) + "deg");
    tab.style.setProperty("--rz", v.rz.toFixed(2) + "deg");
  });
  // Moving the mouse turns the tab in your fingers.
  tab.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const box = tab.getBoundingClientRect(), x = (e.clientX - box.left) / box.width - 0.5, y = (e.clientY - box.top) / box.height;
    to({ lift: 0.7 + Math.min(1, Math.max(0, y)) * 0.4, ry: x * 26, rz: x * -4 });
  });
  tab.addEventListener("pointerleave", () => { if (document.activeElement !== tab || !tab.matches(":focus-visible")) to({ lift: 0, ry: 0, rz: 0 }); });
  tab.addEventListener("focus", () => { if (tab.matches(":focus-visible")) to({ lift: 0.9, ry: 0, rz: 0 }); });
  tab.addEventListener("blur", () => to({ lift: 0, ry: 0, rz: 0 }));
}

// Rips from right to left along the holes, then comes away in your hand.
async function tearTab(tab) {
  if (calm.matches) return;
  const paper = tab.querySelector(".paper");
  tab.parentElement.classList.add("torn");
  tab.classList.add("live");
  tab.style.zIndex = 9;
  paper.style.transformOrigin = "0 0";
  paper.animate([
    { transform: "rotate(0deg)" },
    { transform: "rotate(10deg) translateY(2px)", offset: 0.42, easing: "cubic-bezier(.3,0,.9,.5)" },
    { transform: "translate(12%, 70px) rotate(26deg) scale(1.25)", opacity: 1, offset: 0.85 },
    { transform: "translate(14%, 90px) rotate(29deg) scale(1.3)", opacity: 0 },
  ], { duration: 380, fill: "forwards" });
  await wait(330);
}

/* ---------- Stickers ---------- */

function stickerHTML(file) {
  const src = `stickers/${file}.webp`;
  return `<span class="peel"><img class="front" src="${src}" alt=""><span class="flap"><img src="${src}" alt=""></span></span>`;
}

// How far the visible shape reaches in a direction, so the peel starts at the real edge and not at the empty corner.
function reach(img, dx, dy) {
  let max = -Infinity, min = Infinity;
  const take = (x, y) => { const p = x * dx + y * dy; if (p > max) max = p; if (p < min) min = p; };
  try {
    const n = 72, c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true });
    c.width = c.height = n;
    g.drawImage(img, 0, 0, n, n);
    const a = g.getImageData(0, 0, n, n).data;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++)
      if (a[(y * n + x) * 4 + 3] > 128) take(((x + 0.5) / n) * img.offsetWidth, ((y + 0.5) / n) * img.offsetHeight);
  } catch { // opened straight from the disk: fall back to the picture's box, pulled in a little
    const w = img.offsetWidth, h = img.offsetHeight;
    for (const x of [w * 0.1, w * 0.9]) for (const y of [h * 0.1, h * 0.9]) take(x, y);
  }
  return [min, max];
}

// The part of a w × h box on one side of the fold line.
function half(w, h, dx, dy, c, side) {
  const box = [[0, 0], [w, 0], [w, h], [0, h]], out = [], d = (p) => (p[0] * dx + p[1] * dy - c) * side;
  box.forEach((p, i) => {
    const q = box[(i + 1) % 4], a = d(p), b = d(q);
    if (a >= 0) out.push(p);
    if (a >= 0 !== b >= 0) { const t = a / (a - b); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
  });
  return out.length ? `polygon(${out.map((p) => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(",")})` : "polygon(0 0,0 0,0 0)";
}

function livePeel(peel, hot = peel) {
  const front = peel.querySelector(".front"), flap = peel.querySelector(".flap img");
  let dx = 0.86, dy = 0.51, edge = null;
  const to = spring({ up: 0 }, ({ up }) => {
    const on = up > 0.004 && edge;
    peel.classList.toggle("up", !!on);
    if (!on) { front.style.clipPath = ""; return; }
    const w = front.offsetWidth, h = front.offsetHeight, c = edge[1] - up * (edge[1] - edge[0]);
    front.style.clipPath = half(w, h, dx, dy, c, -1);
    flap.style.clipPath = half(w, h, dx, dy, c, 1);
    // Mirror the lifted part across the fold line.
    flap.style.transform = `matrix(${1 - 2 * dx * dx},${-2 * dx * dy},${-2 * dx * dy},${1 - 2 * dy * dy},${2 * c * dx},${2 * c * dy})`;
  });
  const start = (sx = 1, sy = 1) => { dx = 0.86 * sx; dy = 0.51 * sy; edge = reach(front, dx, dy); };
  const corner = (e) => { // peel from the corner nearest to the mouse
    const b = peel.getBoundingClientRect();
    start(e.clientX < b.left + b.width / 2 ? -1 : 1, e.clientY < b.top + b.height / 2 ? -1 : 1);
  };
  hot.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { corner(e); to({ up: 0.2 }); } });
  hot.addEventListener("pointermove", (e) => { // tug: pulling toward the middle lifts more
    if (e.pointerType !== "mouse" || !edge) return;
    const b = peel.getBoundingClientRect(), far = Math.hypot((e.clientX - b.left) / b.width - 0.5, (e.clientY - b.top) / b.height - 0.5);
    to({ up: 0.17 + Math.max(0, 0.6 - far) * 0.22 });
  });
  hot.addEventListener("pointerleave", () => to({ up: 0 }));
  hot.addEventListener("focus", () => { if (hot.matches(":focus-visible")) { start(); to({ up: 0.24 }); } });
  hot.addEventListener("blur", () => to({ up: 0 }));
  return {
    async off() { if (calm.matches) return; if (!edge) start(); to({ up: 1 }); await wait(260); },
  };
}

// The sticker slaps down above the project picture.
function land(el) {
  if (calm.matches) return;
  el.animate([
    { transform: "scale(2) rotate(12deg)", opacity: 0 },
    { transform: "scale(.93) rotate(-5deg)", opacity: 1, offset: 0.55 },
    { transform: "scale(1.03) rotate(-4deg)", offset: 0.78 },
    { transform: "scale(1) rotate(-4deg)" },
  ], { duration: 420, easing: "cubic-bezier(.3,.1,.4,1)" });
}
