import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../../public/left-arrow-2.svg";
import projects from "../../data/projects/index.json";
import NavigationMenu from "../../components/NavigationMenu";
import ContactFooter from "../../components/ContactFooter";
import Layout from "../../components/layouts/Layout";

const meta = {
  title: "The Garage - Our Projects",
};

const Project = ({ project }) => {
  return (
    <Link href={`/projects/${project.slug}`}>
      <a className="db futura-medium f3 pv4 ttu bb">{project.name}</a>
    </Link>
  );
};

const ProjectPage = ({ projects }) => {
  return (
    <Layout meta={meta}>
      <div className="left-side flex flex-column pa2 pa4-ns pb0-ns h-100">
        <h1 className="futura ma3">Projects</h1>
        <div className="mw4 mb3 bb bw1 b--white mh3" />
        <div className="flex-1 mw7 mh3 mt5">
          {projects.map((project, index) => (
            <Project project={project} key={index} />
          ))}
        </div>
        <Link href="/">
          <a className="ic-back back-nav w-auto pl0 pv3 mb2 mh3">
            <Image src={leftArrow2} alt="Back to home" />
            <span className="pl1 ml1 futura-medium ttu">Back</span>
          </a>
        </Link>
      </div>
      <div className="right-side flex flex-column h-100">
        <div className="flex-1 flex flex-column pt6 items-center"></div>
        <ContactFooter />
      </div>
    </Layout>
  );
};

ProjectPage.getInitialProps = () => ({ projects: projects });

export default ProjectPage;
