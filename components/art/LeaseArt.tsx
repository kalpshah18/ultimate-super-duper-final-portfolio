import { Frame } from "./Frame";
import s from "./art.module.css";

export function LeaseArt() {
  return (
    <Frame label="A price path running through a widening band of risk">
      <rect width="640" height="400" fill="#e8e5c3" />
      <path
        d="M0 214c60-8 90-40 150-34s90 34 150 6L640 30V372L300 262c-60-22-90 6-150 2S60 236 0 232z"
        fill="#002263"
      />
      <path d="M300 186L640 118v170L300 246z" fill="#00113a" />
      <path d="M300 0v400" stroke="#890304" strokeWidth="4" strokeDasharray="10 8" />
      <path
        className={s.draw}
        pathLength="100"
        d="M0 223l34-10 26 14 30-26 28 10 32-16 30 22 34-6 26 18 32-20 28 8 34-26 30 30 34-14 26-34 36 26 30-12 34-28 28 20 48-24"
        stroke="#f8f2bf"
        strokeWidth="7"
        strokeLinejoin="round"
        fill="none"
        strokeDasharray="100"
      />
    </Frame>
  );
}
