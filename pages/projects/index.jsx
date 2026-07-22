import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../../public/left-arrow-2.svg";
import projects from "../../data/projects/index.json";
import ContactFooter from "../../components/ContactFooter";
import Layout from "../../components/layouts/Layout";

const meta = {
  title: "The Garage - Our Projects",
};

const Project = ({ project }) => {
  return (
    <Link href={`/projects/${project.slug}`} passHref>
      <div className="db ibm-plex-sans f3 pv4 ttu bb b--white-20 light-silver">{project.name}</div>
    </Link>
  );
};

const ProjectPage = ({ projects }) => {
  return (
    <Layout meta={meta}>
      <div className="left-side w-100 flex flex-column pa2 pa4-ns pb0-ns h-100">
        <h1 className="ibm-plex-sans ttu mh3 mt5 mt3-ns light-silver">Projects</h1>
        <div className="mw4 mb3 bb b--white-20 mh3" />
        <div className="flex-1 mw7 mh3 mt5">
          {projects.map((project, index) => (
            <Project project={project} key={index} />
          ))}
        </div>
        <Link href="/" passHref>
          <div className="ic-back back-nav w-auto pl0 pv3 mb2 mh3 mt4 mt0-ns">
            <Image src={leftArrow2} alt="Back to home" />
            <span className="pl1 ml1 ibm-plex-mono ttu light-silver">Back</span>
          </div>
        </Link>
      </div>
      <div className="right-side flex flex-column h-100">
        <div className="flex-1 flex flex-column pt6 items-center"></div>
        <ContactFooter />
      </div>
    </Layout>
  );
};

export function getStaticProps() {
  return { props: { projects } };
}

export default ProjectPage;
