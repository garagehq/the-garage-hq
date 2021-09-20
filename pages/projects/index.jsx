import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../../public/left-arrow-2.svg";
import projects from "../../data/projects.json";
import NavigationMenu from "../../components/NavigationMenu";

const Project = ({ project }) => {
  return (
    <Link href={`/projects/${project.id}`}>
      <a className="db futura-medium f3 pv4 ttu bb">{project.name}</a>
    </Link>
  );
};

const WorkPage = ({ projects }) => {
  return (
    <div className="page white flex source bg-black relative courier pa5">
      <NavigationMenu />
      <div className="layout ba b--white bw1 flex w-100">
        <div className="left-side flex flex-column pa4 pb0">
          <h1 className="futura mt3 mb3 mh3">Projects</h1>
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
        <div className="right-side flex flex-column">
          <div className="flex flex-column flex-1 pv3 ph4">
            <div className="flex-1 flex flex-column pt6 items-center"></div>
            <div className="flex items-center mb2 justify-between futura-medium ttu">
              <a className="ic-email" href="mailto:hello@thegarage.dev">
                hello@thegarage.dev
              </a>
              <a className="ic-phone" href="tel:+16072845348">
                +1-607-BUILD-IT
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

WorkPage.getInitialProps = () => ({ projects: projects });

export default WorkPage;
