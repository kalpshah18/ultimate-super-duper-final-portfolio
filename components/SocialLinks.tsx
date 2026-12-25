import { links } from "@/data/site";
import s from "./SocialLinks.module.css";

export function SocialLinks() {
  return (
    <ul className={s.list}>
      {links.map(({ href, label }) => (
        <li key={href}>
          <a href={href}>
            <span className="line">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
