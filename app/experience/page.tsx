import type { Metadata } from "next";
import Image from "next/image";
import { Arrow } from "@/components/Arrow";
import { Footer } from "@/components/Footer";
import { leadership, next, results, roles } from "@/data/experience";
import stage from "@/public/images/stage.jpg";
import s from "./experience.module.css";

export const metadata: Metadata = {
  title: "Work experience",
  description: "Kalp Shah's internships, teaching, leadership roles and competition results.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <section className={s.top}>
        <div className={s.intro}>
          <h1 className={`display ${s.heading}`}>Work experience</h1>
          <p>B.Tech in Electrical Engineering with a minor in Computer Science, IIT Gandhinagar, 2024 to 2028.</p>
        </div>
        <a className={`group ${s.next}`} href={next.href}>
          <span className={s.nextMeta}>
            <span>Incoming</span>
            <span>{next.when}</span>
          </span>
          <span>
            <span className={s.company}>{next.company}</span>
            <span className={s.nextRole}>
              {next.role}
              <Arrow />
            </span>
          </span>
        </a>
      </section>

      <section aria-label="Past roles" className={s.roles}>
        <div className={s.track}>
          <div className={s.rail} aria-hidden="true">
            <div className={s.pulse} />
          </div>
          {roles.map((role) => (
            <article key={role.org} className={s.role}>
              <div className={s.year}>{role.year}</div>
              <div className={s.detail}>
                <h2>{role.title}</h2>
                <p className={s.org}>{role.org}</p>
                <p>{role.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={s.leading}>
        <div className={s.leadText}>
          <h2 className="section-title">Leading teams</h2>
          {leadership.map(({ title, text }) => (
            <div key={title} className={s.leadItem}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className={s.photo}>
          <Image
            src={stage}
            alt="Kalp Shah on stage with a clicker, presenting slides about Inter IIT Tech Meet"
            fill
            sizes="(max-width: 900px) 110vw, 760px"
            className={s.img}
          />
        </div>
      </section>

      <section className={s.results}>
        <h2 className="section-title">Results</h2>
        <div className={s.resultGrid}>
          {results.map(({ place, field, title, detail }) => (
            <div key={title}>
              <div className={s.place}>
                {place}
                {field && <span className={s.field}>/{field}</span>}
              </div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
