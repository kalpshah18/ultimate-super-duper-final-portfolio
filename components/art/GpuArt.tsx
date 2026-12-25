import { Frame } from "./Frame";
import s from "./art.module.css";

const colours = ["#f8f2bf", "#e8e5c3", "#890304"];

// Three racks of 8 x 2 slots, held in blocks that change hands together.
const slots = [0, 1, 2].flatMap((rack) =>
  Array.from({ length: 16 }, (_, i) => {
    const col = i >> 1;
    const row = i & 1;
    const team = (Math.floor(col / 3) + rack) % 3;
    const jitter = ((col * 5 + rack * 3 + row * 2) % 12) * 0.05;
    return {
      x: 58 + col * 67,
      y: 50 + rack * 114 + row * 38,
      fill: colours[team],
      delay: `${-(team * 2.33 + jitter).toFixed(2)}s`,
    };
  }),
);

export function GpuArt() {
  return (
    <Frame label="A rack of GPU slots being shared between three teams">
      <rect width="640" height="400" fill="#00113a" />
      {[36, 150, 264].map((y) => (
        <rect key={y} x="40" y={y} width="560" height="100" fill="#002263" />
      ))}
      {slots.map(({ x, y, fill, delay }) => (
        <rect
          key={`${x}-${y}`}
          className={s.slot}
          x={x}
          y={y}
          width="55"
          height="32"
          fill={fill}
          style={{ animationDelay: delay }}
        />
      ))}
    </Frame>
  );
}
