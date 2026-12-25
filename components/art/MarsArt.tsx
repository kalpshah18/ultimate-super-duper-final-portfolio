import { Frame } from "./Frame";
import s from "./art.module.css";

export function MarsArt() {
  return (
    <Frame label="Cratered ground seen from above with a landing ellipse settling on a flat patch">
      <rect width="640" height="400" fill="#890304" />
      <path d="M0 0h300q-40 90-150 104T0 190z" fill="#740203" />
      <path d="M640 400H250q90-34 170-28t220-122z" fill="#740203" />
      <g>
        <ellipse cx="128" cy="258" rx="92" ry="80" fill="#b24a38" />
        <ellipse cx="122" cy="252" rx="86" ry="74" fill="#5c0102" />
        <ellipse cx="137" cy="268" rx="61" ry="50" fill="#740203" />
        <ellipse cx="468" cy="86" rx="74" ry="62" fill="#b24a38" />
        <ellipse cx="463" cy="81" rx="69" ry="57" fill="#5c0102" />
        <ellipse cx="475" cy="93" rx="49" ry="38" fill="#740203" />
        <ellipse cx="566" cy="238" rx="38" ry="32" fill="#b24a38" />
        <ellipse cx="563" cy="235" rx="35" ry="29" fill="#5c0102" />
        <ellipse cx="570" cy="242" rx="25" ry="20" fill="#740203" />
        <ellipse cx="262" cy="66" rx="30" ry="25" fill="#b24a38" />
        <ellipse cx="260" cy="64" rx="28" ry="23" fill="#5c0102" />
        <ellipse cx="265" cy="69" rx="20" ry="16" fill="#740203" />
        <ellipse cx="300" cy="352" rx="22" ry="18" fill="#b24a38" />
        <ellipse cx="298" cy="351" rx="20" ry="17" fill="#5c0102" />
        <ellipse cx="302" cy="354" rx="15" ry="11" fill="#740203" />
        <ellipse cx="42" cy="96" rx="20" ry="16" fill="#b24a38" />
        <ellipse cx="41" cy="95" rx="19" ry="15" fill="#5c0102" />
        <ellipse cx="44" cy="98" rx="13" ry="10" fill="#740203" />
      </g>
      <path
        d="M0 80h640M0 160h640M0 240h640M0 320h640M80 0v400M160 0v400M240 0v400M320 0v400M400 0v400M480 0v400M560 0v400"
        stroke="#f8f2bf"
        strokeOpacity=".28"
        strokeWidth="1.5"
      />
      <g fill="#f8f2bf" fillOpacity=".22">
        <rect x="320" y="160" width="160" height="160" />
        <rect x="240" y="160" width="80" height="80" />
      </g>
      <rect className={s.scan} x="0" y="0" width="640" height="3" fill="#f8f2bf" />
      <g className={s.seek}>
        <ellipse cx="386" cy="238" rx="72" ry="44" fill="none" stroke="#f8f2bf" strokeWidth="5" />
        <path d="M386 212v52M360 238h52" stroke="#f8f2bf" strokeWidth="5" />
      </g>
    </Frame>
  );
}
