import { Frame } from "./Frame";
import s from "./art.module.css";

export function PinArt() {
  return (
    <Frame label="A delivery pin hopping from the wrong building to the right one">
      <rect width="640" height="400" fill="#f8f2bf" />
      <rect width="640" height="400" fill="#e8e5c3" />
      <path d="M-10 300H650M210-10V410M440-10V300" stroke="#cfc99c" strokeWidth="40" />
      <g fill="#00113a">
        <path d="M54 96h112v150H54z" />
        <path d="M262 60h126v76H262zM262 168h126v84H262z" />
        <path d="M492 70h96v176h-96zM262 340h230v70H262zM40 340h120v70H40z" />
      </g>
      <g fill="#002263">
        <path d="M54 96l-14-14h112l14 14zM262 60l-14-14h126l14 14zM262 168l-14-14h126l14 14zM492 70l-14-14h96l14 14zM54 96L40 82v150l14 14zM262 60l-14-14v76l14 14zM262 168l-14-14v84l14 14zM492 70l-14-14v176l14 14z" />
      </g>
      <path
        className={s.dash}
        d="M110 300H440V160H484"
        stroke="#890304"
        strokeWidth="7"
        strokeDasharray="14 11"
        fill="none"
      />
      <rect x="484" y="142" width="16" height="36" fill="#890304" />
      <g className={s.hop}>
        <path d="M110 296c-34-44-44-60-44-82a44 44 0 0 1 88 0c0 22-10 38-44 82z" fill="#890304" />
        <circle cx="110" cy="213" r="17" fill="#f8f2bf" />
      </g>
    </Frame>
  );
}
