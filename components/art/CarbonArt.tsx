import { Frame } from "./Frame";
import s from "./art.module.css";

const bars = [70, 96, 84, 128, 110, 150, 138, 176, 160, 206, 190, 232];

// Four event widths, repeated so the feed can loop every 320 units.
const events = Array.from({ length: 4 }, (_, i) => i * 320).flatMap((start) => [
  { x: start + 16, w: 52 },
  { x: start + 100, w: 28 },
  { x: start + 160, w: 76 },
  { x: start + 268, w: 36 },
]);

export function CarbonArt() {
  return (
    <Frame label="Market bars updating as events stream in">
      <rect width="640" height="400" fill="#002263" />
      <path d="M0 90h640M0 168h640M0 246h640" stroke="#f8f2bf" strokeOpacity=".2" strokeWidth="2" />
      {bars.map((h, i) => (
        <rect
          key={h}
          className={s.bar}
          x={40 + i * 48}
          y={300 - h}
          width="32"
          height={h}
          fill="#f8f2bf"
          style={{ animationDelay: `${-(((i * 7) % 12) * 0.27).toFixed(2)}s` }}
        />
      ))}
      <rect y="324" width="640" height="76" fill="#890304" />
      <g className={s.feed} fill="#f8f2bf">
        {events.map(({ x, w }) => (
          <rect key={x} x={x} y="348" width={w} height="28" />
        ))}
      </g>
    </Frame>
  );
}
