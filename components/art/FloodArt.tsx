import { Frame } from "./Frame";
import s from "./art.module.css";

export function FloodArt() {
  return (
    <Frame label="A street camera view of rising water beside a depth gauge">
      <rect width="640" height="400" fill="#002263" />
      <circle cx="508" cy="82" r="34" fill="#f8f2bf" />
      <path d="M0 400V170h70v-40h64v60h40V96h88v74h30v230z" fill="#00113a" />
      <path d="M430 400V150l44-30 44 30v36h34v-52h88v266z" fill="#00113a" />
      <g fill="#f8f2bf">
        <rect x="190" y="118" width="14" height="20" />
        <rect x="216" y="118" width="14" height="20" />
        <rect x="190" y="156" width="14" height="20" />
        <rect x="86" y="152" width="14" height="20" />
        <rect x="466" y="160" width="16" height="22" />
        <rect x="574" y="156" width="14" height="20" />
        <rect x="600" y="156" width="14" height="20" />
        <rect x="574" y="194" width="14" height="20" />
      </g>
      <g>
        <rect x="322" y="92" width="52" height="308" fill="#f8f2bf" />
        <rect x="362" y="92" width="12" height="308" fill="#e8e5c3" />
        <g fill="#890304">
          <rect x="322" y="112" width="30" height="12" />
          <rect x="322" y="136" width="18" height="12" />
          <rect x="322" y="160" width="30" height="12" />
          <rect x="322" y="184" width="18" height="12" />
          <rect x="322" y="208" width="30" height="12" />
          <rect x="322" y="232" width="18" height="12" />
          <rect x="322" y="256" width="30" height="12" />
          <rect x="322" y="280" width="18" height="12" />
          <rect x="322" y="304" width="30" height="12" />
        </g>
      </g>
      <g className={s.tide}>
        <g className={s.wave}>
          <path
            d="M-20 262q40-18 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0V520H-20z"
            fill="#e8e5c3"
            fillOpacity=".9"
          />
          <path d="M-20 300q40-14 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0V520H-20z" fill="#890304" />
        </g>
        <path d="M392 252h34M409 252V96M392 96h34" stroke="#f8f2bf" strokeWidth="4" fill="none" />
      </g>
      <path d="M28 68V28h40M572 28h40v40M612 332v40h-40M68 372H28v-40" stroke="#f8f2bf" strokeWidth="5" fill="none" />
    </Frame>
  );
}
