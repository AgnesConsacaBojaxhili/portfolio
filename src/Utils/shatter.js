import html2canvas from "html2canvas-pro";

let busy = false;

export async function shatterTo(id, clickX, clickY) {
  const target = document.getElementById(id);
  if (!target || busy) return;

  // already on that section
  if (Math.abs(target.getBoundingClientRect().top) < 50) return;

  const jump = () => {
    target.scrollIntoView({ behavior: "instant", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    jump();
    return;
  }

  busy = true;
  const W = window.innerWidth;
  const H = window.innerHeight;

  // 1. screenshot the current screen
  let shot;
  try {
    const canvas = await html2canvas(document.body, {
      x: window.scrollX,
      y: window.scrollY,
      width: W,
      height: H,
      scale: 1,
      useCORS: true,
      backgroundColor: "#0b0908",
    });
    shot = canvas.toDataURL("image/jpeg", 0.85);
  } catch {
    jump();
    busy = false;
    return;
  }

  // 2. make a jittered grid of points, then split each cell into 2 triangles
  const COLS = 7;
  const ROWS = 5;
  const pts = [];
  for (let r = 0; r <= ROWS; r++) {
    pts[r] = [];
    for (let c = 0; c <= COLS; c++) {
      const edge = r === 0 || c === 0 || r === ROWS || c === COLS;
      const jx = edge ? 0 : (Math.random() - 0.5) * (100 / COLS) * 0.8;
      const jy = edge ? 0 : (Math.random() - 0.5) * (100 / ROWS) * 0.8;
      pts[r][c] = [(c / COLS) * 100 + jx, (r / ROWS) * 100 + jy];
    }
  }

  const tris = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const a = pts[r][c];
      const b = pts[r][c + 1];
      const d = pts[r + 1][c];
      const e = pts[r + 1][c + 1];
      if (Math.random() > 0.5) tris.push([a, b, e], [a, e, d]);
      else tris.push([a, b, d], [b, e, d]);
    }
  }

  // 3. overlay with the shards
  const overlay = document.createElement("div");
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    zIndex: "9999",
    pointerEvents: "none",
  });
  document.body.appendChild(overlay);

  // go to the next section underneath the overlay
  jump();

  const ox = clickX ?? W / 2;
  const oy = clickY ?? H / 2;

  const animations = tris.map((t) => {
    const el = document.createElement("div");
    Object.assign(el.style, {
      position: "absolute",
      inset: "0",
      backgroundImage: `linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0) 45%), url(${shot})`,
      backgroundSize: "100% 100%",
      clipPath: `polygon(${t.map(([x, y]) => `${x}% ${y}%`).join(",")})`,
    });

    const mx = ((t[0][0] + t[1][0] + t[2][0]) / 3 / 100) * W;
    const my = ((t[0][1] + t[1][1] + t[2][1]) / 3 / 100) * H;
    const dx = mx - ox;
    const dy = my - oy;
    const dist = Math.hypot(dx, dy) || 1;
    const push = 200 + Math.random() * 300;
    const tx = (dx / dist) * push;
    const ty = (dy / dist) * push + 500 + Math.random() * 300; // gravity
    const rot = (Math.random() - 0.5) * 140;

    el.style.transformOrigin = `${mx}px ${my}px`;
    overlay.appendChild(el);

    return el.animate(
      [
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        { transform: `translate(${tx}px,${ty}px) rotate(${rot}deg)`, opacity: 0 },
      ],
      {
        duration: 1000 + Math.random() * 400,
        delay: 120 + (dist / Math.hypot(W, H)) * 250,
        easing: "cubic-bezier(.5,0,.9,.4)",
        fill: "both",
      }
    ).finished;
  });

  await Promise.all(animations);
  overlay.remove();
  busy = false;
}