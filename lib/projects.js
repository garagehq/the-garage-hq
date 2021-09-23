import fs from "fs";
import { join } from "path";
import projects from "../data/projects.json";

export function getProjectBySlug(slug) {
  const projectsDirectory = join(process.cwd(), "data", "projects");
  const realSlug = slug.replace(/\.md$/, "");
  const fullPath = join(projectsDirectory, `${realSlug}.md`);
  const content = fs.readFileSync(fullPath, "utf8");
  const project = projects.find((project) => project.slug === realSlug);

  return { slug: realSlug, meta: project.meta, content, project };
}

export function getAllProjects() {
  const projectsDirectory = join(process.cwd(), "data", "projects");
  return fs.readdirSync(projectsDirectory).map((file) => {
    return { slug: file.replace(/\.md$/, "") };
  });
}
