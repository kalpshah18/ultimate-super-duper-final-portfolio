import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { next } from "@/data/experience";
import { featured } from "@/data/projects";
import marathon from "@/public/images/marathon.jpg";
import s from "./home.module.css";

export default function Home() {
  const [lead, ...rest] = featured;
  return (
    <>
      <Hero />

      <section className={s.projects}>
        <div className={s.head}>
          <h2 className="section-title">Selected projects</h2>
          <Link href="/projects" className={`group action ${s.all}`}>
            <span className="line">All nine projects</span>
            <Arrow />
          </Link>
        </div>
        <ProjectCard project={lead} variant="wide" heading="h3" />
        <div className={s.tiles}>
          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="tile" heading="h3" />
          ))}
        </div>
      </section>

      <section className={s.about}>
        <div className={s.photo}>
          <Image
            src={marathon}
            alt="Kalp Shah giving two thumbs up with a finisher’s medal and a 10 km bib at the Ahmedabad Marathon"
            fill
            sizes="(max-width: 900px) 140vw, 840px"
            className={s.img}
          />
        </div>
        <div className={s.text}>
          <h2 className={s.title}>EECS at IIT Gandhinagar, Class of 2028</h2>
          <p>
            I am pursuing a B.Tech in Electrical Engineering with a minor in Computer Science. Most of my work sits
            between models and machines: sharing GPUs fairly, measuring floods through one camera, matching orders in under
            a microsecond.
          </p>
          <p>
            On campus I coordinate the Technical Council’s 13+ clubs, led our 91-person Inter IIT Tech Meet contingent,
            and co-taught a short course on C++ and the STL.
          </p>
          <Link href="/experience" className={`group ${s.next}`}>
            <span className={s.nextRole}>
              Next: {next.company}, {next.when}
            </span>
            <span className="action">
              <span className="line">Work experience</span>
              <Arrow />
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
