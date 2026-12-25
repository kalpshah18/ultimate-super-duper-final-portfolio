import { site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";
import s from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={s.footer}>
      <h2 className={s.title}>Write to me</h2>
      <a className={s.email} href={`mailto:${site.email}`}>
        <span className="line">{site.email}</span>
      </a>
      <div className={s.row}>
        <SocialLinks />
        <span className={s.copy}>© 2026 {site.name}</span>
      </div>
    </footer>
  );
}
