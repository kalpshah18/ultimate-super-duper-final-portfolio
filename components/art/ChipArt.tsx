import { Frame } from "./Frame";
import s from "./art.module.css";

export function ChipArt() {
  return (
    <Frame label="A paddle and ball game playing on a chunky pixel screen">
      <rect width="640" height="400" fill="#890304" />
      <rect x="52" y="40" width="536" height="320" rx="22" fill="#5c0102" />
      <rect x="64" y="40" width="524" height="308" rx="20" fill="#e8e5c3" />
      <rect x="88" y="62" width="476" height="264" rx="6" fill="#00113a" />
      <g fill="#f8f2bf">
        <path
          d="M322 76h10v20h-10zM322 116h10v20h-10zM322 156h10v20h-10zM322 196h10v20h-10zM322 236h10v20h-10zM322 276h10v20h-10z"
          fillOpacity=".45"
        />
        <path d="M240 80h40v10h-30v10h30v30h-40v-10h30v-10h-30z" />
        <path d="M374 80h40v50h-40v-10h30v-10h-30v-10h30v-10h-30z" />
        <rect className={s.pl} x="108" y="170" width="14" height="64" />
        <rect className={s.pr} x="530" y="170" width="14" height="64" />
        <rect className={s.ball} x="124" y="194" width="16" height="16" />
      </g>
    </Frame>
  );
}
