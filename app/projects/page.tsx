import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { ProjectBrowser } from "@/components/ProjectBrowser";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Nine projects by Kalp Shah: trading systems, C++, ML infrastructure, computer vision and data products.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectBrowser />
      <Footer />
    </>
  );
}
