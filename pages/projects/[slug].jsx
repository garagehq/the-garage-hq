import ProjectsLayout from "../../components/layouts/ProjectsLayout";
import { getAllDocuments, getDocumentBySlug, TYPE } from "../../lib/documents";
import parseMarkdown from "../../lib/markdown";

export default function ProjectPage({ meta, content, document }) {
  return (
    <ProjectsLayout project={document} meta={meta}>
      {content}
    </ProjectsLayout>
  );
}

export async function getStaticProps({ params }) {
  const data = getDocumentBySlug(params.slug, TYPE.PROJECTS);
  const content = parseMarkdown(data.content);

  return { props: { ...data, content } };
}

export async function getStaticPaths() {
  const projects = getAllDocuments(TYPE.PROJECTS);
  const paths = projects.map((i) => ({ params: { slug: i.slug } }));

  return { paths, fallback: false };
}
