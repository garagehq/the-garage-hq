import fs from "fs";
import { join } from "path";

export const TYPE = {
  PROJECTS: "projects",
  CLIENTS: "clients",
};

const META_FILE_NAME = "index.json";

export function getDocumentBySlug(slug, type) {
  const directory = join(process.cwd(), "data", type);
  const realSlug = slug.replace(/\.md$/, "");
  const fullPath = join(directory, `${realSlug}.md`);
  const metaPath = join(directory, "index.json");
  const content = fs.readFileSync(fullPath, "utf8");
  const rawMeta = fs.readFileSync(metaPath, "utf8");
  const document = JSON.parse(rawMeta).find((i) => i.slug === slug);

  return { slug: realSlug, meta: document.meta, content, document };
}

export function getAllDocuments(type) {
  const directory = join(process.cwd(), "data", type);
  return fs
    .readdirSync(directory)
    .map((file) =>
      file !== META_FILE_NAME ? { slug: file.replace(/\.md$/, "") } : undefined
    )
    .filter(Boolean);
}
