import ProjectsLayout from "../../components/layouts/ProjectsLayout";
import { getAllProjects, getProjectBySlug } from "../../lib/projects";
import parseMarkdown from "../../lib/markdown";

export default function Doc({ meta, content, project }) {
  return (
    <ProjectsLayout project={project} meta={meta}>
      {content}
    </ProjectsLayout>
  );
}

export async function getStaticProps({ params }) {
  const data = getProjectBySlug(params.slug);
  const content = parseMarkdown(data.content);

  return { props: { ...data, content } };
}

export async function getStaticPaths() {
  const projects = getAllProjects();
  const paths = projects.map((i) => ({ params: { slug: i.slug } }));

  return { paths, fallback: false };
}
