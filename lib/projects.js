import matter from "gray-matter";
import fs from "fs";
import { join } from "path";

export function getProjectBySlug(slug) {
  const projectsDirectory = join(process.cwd(), "data", "projects");
  const realSlug = slug.replace(/\.md$/, "");
  const fullPath = join(projectsDirectory, `${realSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return { slug: realSlug, meta: data, content };
}

export function getAllProjects() {
  const projectsDirectory = join(process.cwd(), "data", "projects");
  return fs.readdirSync(projectsDirectory).map((file) => {
    return { slug: file.replace(/\.md$/, "") };
  });
}
