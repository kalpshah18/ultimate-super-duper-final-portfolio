import { Frame } from "./Frame";
import s from "./art.module.css";

// One row per price level: y, bid width, ask width.
const levels = [
  [30, 72, 230],
  [66, 128, 170],
  [102, 100, 206],
  [138, 188, 124],
  [210, 150, 98],
  [246, 238, 136],
  [282, 166, 66],
  [318, 216, 84],
];

export function BookArt() {
  return (
    <Frame label="An order book with bids on the left meeting asks on the right">
      <rect width="640" height="400" fill="#e8e5c3" />
      {levels.map(([y, bid, ask], i) => (
        <g key={y}>
          <rect
            className={s.bid}
            x={308 - bid}
            y={y}
            width={bid}
            height="28"
            fill="#002263"
            style={{ animationDelay: `${-((i * 1.3) % 3.4)}s` }}
          />
          <rect
            className={s.ask}
            x="332"
            y={y}
            width={ask}
            height="28"
            fill="#890304"
            style={{ animationDelay: `${-((i * 0.9 + 2) % 3.4)}s` }}
          />
        </g>
      ))}
      <rect y="174" width="640" height="28" fill="#00113a" />
      <rect className={s.hit} x="264" y="174" width="112" height="28" fill="#f8f2bf" />
      <path d="M320 0v400" stroke="#00113a" strokeWidth="4" />
    </Frame>
  );
}
