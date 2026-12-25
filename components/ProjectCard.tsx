import type { Project } from "@/data/projects";
import { Arrow } from "./Arrow";
import { Art } from "./art";
import s from "./ProjectCard.module.css";

type Props = {
  project: Project;
  /** plain: projects page. tile and wide: home page. */
  variant?: "plain" | "tile" | "wide";
  heading?: "h2" | "h3";
};

export function ProjectCard({ project, variant = "plain", heading: Heading = "h2" }: Props) {
  const { title, description, link, art } = project;
  const className = `group ${s.card} ${s[variant]}`;
  const body = (
    <>
      <div className={s.art}>
        <Art name={art} />
      </div>
      <div className={s.body}>
        <div>
          <Heading className={s.title}>{title}</Heading>
          <p className={s.text}>{description}</p>
        </div>
        {link && (
          <span className={`action ${s.link}`}>
            <span className="line">{link.label}</span>
            <Arrow />
          </span>
        )}
      </div>
    </>
  );
  return link ? (
    <a href={link.href} className={className} data-variant={variant}>
      {body}
    </a>
  ) : (
    <article className={className} data-variant={variant}>
      {body}
    </article>
  );
}
