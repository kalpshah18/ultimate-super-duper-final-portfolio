import { Frame } from "./Frame";
import s from "./art.module.css";

// One 640-unit cycle, drawn twice so it can scroll without a seam.
const STEP = 32;
const SPREAD = 36;
const mids = [150, 138, 122, 128, 108, 96, 104, 120, 142, 134, 156, 178, 190, 176, 184, 168, 154, 162, 148, 158];

// Customer trades by step: "ask" means the dealer sold, "bid" means it bought.
const fills: Record<number, "ask" | "bid"> = {
  1: "ask",
  3: "ask",
  6: "bid",
  8: "bid",
  9: "bid",
  14: "ask",
  17: "bid",
};
// Inventory after those trades, hedged back to flat between runs.
const inventory = [0, -1, -1, -2, -1, 0, 1, 1, 2, 3, 2, 1, 0, 0, -1, -1, 0, 1, 1, 0];

const points = [...mids, ...mids].map((mid, i) => ({ x: i * STEP, mid }));
const steps = (offset: number) => points.map(({ x, mid }) => `L${x} ${mid + offset}h${STEP}`).join("");
const band = `M0 ${mids[0] - SPREAD}${steps(-SPREAD)}${[...points]
  .reverse()
  .map(({ x, mid }) => `L${x + STEP} ${mid + SPREAD}h${-STEP}`)
  .join("")}Z`;

export function DealerArt() {
  return (
    <Frame label="A dealer's bid and ask quotes tracking a moving price, with its inventory below swinging around zero">
      <rect width="640" height="400" fill="#890304" />
      <g className={s.tape}>
        <path d={band} fill="#f8f2bf" />
        <path d={`M0 ${mids[0]}${steps(0)}`} fill="none" stroke="#00113a" strokeWidth="5" />
        {points.map(({ x, mid }, i) => {
          const side = fills[i % mids.length];
          if (!side) return null;
          const y = side === "ask" ? mid - SPREAD : mid + SPREAD;
          return (
            <rect key={x} x={x + 5} y={y - 11} width="22" height="22" fill={side === "ask" ? "#00113a" : "#002263"} />
          );
        })}
      </g>
      <rect y="272" width="640" height="128" fill="#002263" />
      <g className={s.tape} fill="#f8f2bf">
        {points.map(({ x }, i) => {
          const held = inventory[i % mids.length];
          const h = Math.abs(held) * 17;
          return held ? <rect key={x} x={x + 4} y={held > 0 ? 336 - h : 336} width="24" height={h} /> : null;
        })}
      </g>
      <path d="M0 336h640" stroke="#e8e5c3" strokeWidth="3" />
    </Frame>
  );
}
