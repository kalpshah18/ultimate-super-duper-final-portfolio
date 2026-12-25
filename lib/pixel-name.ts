/**
 * The hero lettering: KALP SHAH as ~1,100 square cells on one canvas.
 * Cells fly in on load, spring away from the pointer, ripple on tap, and
 * now and then a block turns red. The same canvas eats the photo's edge.
 */

type Elements = {
  hero: HTMLElement;
  name: HTMLElement;
  photo: HTMLElement;
  canvas: HTMLCanvasElement;
};

type Cell = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; wait: number; block: number };
type EdgeCell = { x: number; y: number; depth: number; phase: number };
type Point = { x: number; y: number };

const INK = "#00113a";
const NAVY = "#002263";
const CREAM = "#f8f2bf";
const RED = "#890304";

const WORDS = ["KALP", "SHAH"];
const GLYPHS: Record<string, string[]> = {
  K: ["1...1", "1..1.", "1.1..", "11...", "1.1..", "1..1.", "1...1"],
  A: [".111.", "1...1", "1...1", "11111", "1...1", "1...1", "1...1"],
  L: ["1....", "1....", "1....", "1....", "1....", "1....", "11111"],
  P: ["1111.", "1...1", "1...1", "1111.", "1....", "1....", "1...."],
  S: [".1111", "1....", "1....", ".111.", "....1", "....1", "1111."],
  H: ["1...1", "1...1", "1...1", "11111", "1...1", "1...1", "1...1"],
};

/** Each glyph pixel is 3 x 3 cells, so four letters span 69 cells. */
const COLUMNS = 69;
const LINE_STEP = 25;
const EDGE_DEPTH = 6;

export function mountPixelName({ hero, name, photo, canvas }: Elements): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let ratio = 1;
  let size = 1;
  let origin: Point = { x: 0, y: 0 };
  let gridEnd: Point = { x: 0, y: 0 };
  let cells: Cell[] = [];
  let edge: EdgeCell[] = [];
  let blocks = 0;
  let running = new Map<number, number>();
  let rings: (Point & { t: number })[] = [];
  let pointer: Point | null = null;
  let startedAt = 0;
  let nextRun = 0;
  let frame = 0;
  let visible = true;
  let firstBuild = true;

  function relative(el: HTMLElement) {
    const a = hero.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    return { x: b.left - a.left, y: b.top - a.top, w: b.width };
  }

  function build() {
    const n = relative(name);
    const p = relative(photo);
    width = hero.offsetWidth;
    height = hero.offsetHeight;
    ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    size = n.w / COLUMNS;
    origin = { x: n.x, y: n.y };

    const scatter = firstBuild && !reduced.matches;
    firstBuild = false;
    cells = [];
    blocks = 0;
    WORDS.forEach((word, line) =>
      [...word].forEach((letter, index) =>
        GLYPHS[letter].forEach((row, r) =>
          [...row].forEach((bit, q) => {
            if (bit !== "1") return;
            const block = blocks++;
            for (let i = 0; i < 9; i++) {
              const col = (index * 6 + q) * 3 + (i % 3);
              const hx = n.x + col * size;
              const hy = n.y + (line * LINE_STEP + r * 3 + Math.floor(i / 3)) * size;
              cells.push({
                hx,
                hy,
                block,
                vx: 0,
                vy: 0,
                x: scatter ? n.x + Math.floor(Math.random() * COLUMNS) * size : hx,
                y: scatter ? height - 40 - Math.floor(Math.random() * 12) * size : hy,
                wait: scatter ? 250 + col * 13 + Math.random() * 260 : 0,
              });
            }
          }),
        ),
      ),
    );

    // Beside the text on wide screens, below it on narrow ones.
    const beside = p.x > 10;
    const step = size * 2;
    edge = [];
    for (let along = 0; along < (beside ? height : width); along += step) {
      for (let depth = 0; depth < EDGE_DEPTH; depth++) {
        if (Math.random() <= depth / (EDGE_DEPTH - 0.5)) continue;
        edge.push({
          x: beside ? p.x + depth * step : along,
          y: beside ? along : p.y + depth * step,
          depth,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
    gridEnd = beside ? { x: p.x, y: height } : { x: width, y: p.y };
    running = new Map();
    startedAt = performance.now();
    nextRun = startedAt + 2200;
  }

  function step(t: number) {
    const reach = Math.max(70, size * 9);
    if (t > nextRun) {
      running.set(Math.floor(Math.random() * blocks), t);
      nextRun = t + 260 + Math.random() * 420;
    }
    rings = rings.filter((ring) => t - ring.t < 1300);

    for (const c of cells) {
      if (t - startedAt < c.wait) continue;
      c.vx += (c.hx - c.x) * 0.055;
      c.vy += (c.hy - c.y) * 0.055;
      if (pointer) {
        const dx = c.x - pointer.x;
        const dy = c.y - pointer.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < reach) {
          const push = ((1 - d / reach) * 5.2) / d;
          c.vx += dx * push;
          c.vy += dy * push;
        }
      }
      for (const ring of rings) {
        const dx = c.hx - ring.x;
        const dy = c.hy - ring.y;
        const d = Math.hypot(dx, dy) || 1;
        if (Math.abs(d - (t - ring.t) * 0.75) < 16) {
          c.vx += (dx / d) * 4;
          c.vy += (dy / d) * 4;
        }
      }
      c.vx *= 0.8;
      c.vy *= 0.8;
      c.x += c.vx;
      c.y += c.vy;
    }
  }

  function draw(t: number, still: boolean) {
    if (!ctx) return;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Faint background grid, brighter near the pointer.
    const unit = size * 3;
    ctx.fillStyle = NAVY;
    for (let y = origin.y % unit; y < gridEnd.y; y += unit) {
      for (let x = origin.x % unit; x < gridEnd.x; x += unit) {
        const near = pointer ? Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 230) : 0;
        const w = 3 + near * unit * 0.55;
        ctx.fillRect(x - w / 2, y - w / 2, w, w);
      }
    }

    ctx.fillStyle = INK;
    const full = size * 2;
    for (const e of edge) {
      const scale = e.depth < 1 ? 1 : still ? 0.9 : 0.62 + 0.38 * Math.sin(t / 900 + e.phase);
      const w = full * scale;
      ctx.fillRect(e.x + (full - w) / 2, e.y + (full - w) / 2, w + 0.6, w + 0.6);
    }

    const w = size * 0.84;
    for (const c of cells) {
      const since = running.get(c.block);
      ctx.fillStyle = since !== undefined && t - since < 1500 ? RED : CREAM;
      ctx.fillRect(c.x, c.y, w, w);
    }
  }

  function loop(t: number) {
    step(t);
    draw(t, false);
    frame = requestAnimationFrame(loop);
  }

  function start() {
    cancelAnimationFrame(frame);
    if (reduced.matches) draw(performance.now(), true);
    else if (visible) frame = requestAnimationFrame(loop);
  }

  const rebuild = () => {
    build();
    start();
  };
  const at = (e: PointerEvent): Point => {
    const a = hero.getBoundingClientRect();
    return { x: e.clientX - a.left, y: e.clientY - a.top };
  };
  const onMove = (e: PointerEvent) => {
    pointer = at(e);
  };
  const onLeave = () => {
    pointer = null;
  };
  const onDown = (e: PointerEvent) => {
    rings.push({ ...at(e), t: performance.now() });
  };

  const resize = new ResizeObserver(rebuild);
  resize.observe(hero);
  // No work while the hero is scrolled out of view.
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    start();
  });
  seen.observe(hero);
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);
  hero.addEventListener("pointercancel", onLeave);
  hero.addEventListener("pointerdown", onDown);
  reduced.addEventListener("change", rebuild);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    seen.disconnect();
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
    hero.removeEventListener("pointercancel", onLeave);
    hero.removeEventListener("pointerdown", onDown);
    reduced.removeEventListener("change", rebuild);
  };
}
