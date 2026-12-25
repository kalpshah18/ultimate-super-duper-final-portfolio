"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/data/site";
import s from "./Header.module.css";

const redPages = ["/projects", "/contact"];

export function Header() {
  const path = usePathname();
  return (
    <header className={s.header} data-tone={redPages.includes(path) ? "red" : "ink"}>
      <Link href="/" className={s.name}>
        {site.name}
      </Link>
      <nav aria-label="Main" className={s.nav}>
        {nav.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
            <span className="line">{label}</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}
