"use client";

import { useState } from "react";
import { categories, projects, type Category } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import s from "./ProjectBrowser.module.css";

type Filter = Category | "all";
const filters: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...categories];

export function ProjectBrowser() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((p) => filter === "all" || p.categories.includes(filter));

  return (
    <>
      <section className={s.top}>
        <h1 className="display">Projects</h1>
        <div role="group" aria-label="Filter projects" className={s.filters}>
          {filters.map(({ id, label }) => (
            <button key={id} type="button" className="chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      </section>
      <section aria-label="Project list" className={s.grid}>
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} variant={project === projects[0] ? "wide" : "plain"} />
        ))}
      </section>
    </>
  );
}
