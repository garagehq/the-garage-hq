import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";

import Carousel from "../../sections/Carousel";
import leftArrow from "../../public/left-arrow-2.svg";
import projects from "../../data/projects.json";

const ProjectPage = ({ projects }) => {
  const router = useRouter();
  const { pid } = router.query;
  const project = projects.find((p) => p.id === pid);

  const nextPage = (nextProject) => router.push(`/projects/${nextProject.id}`);
  const prevPage = (prevProject) => router.push(`/projects/${prevProject.id}`);

  return (
    <div className="page white source bg-black relative courier flex flex-column items-center justify-center pa5">
      <div className="layout ba b--white bw1 flex w-100">
        <div className="left-side flex flex-column pa4">
          <h1 className="futura mt0 mb3">{project.name}</h1>
          <div className="mw4 mb3 bb bw1 b--white" />
          <div className="mw7 pr4 flex-1">
            <p className="mt3 flex-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              consequat non orci eget ultricies. Mauris pharetra malesuada
              volutpat. In a sem sit amet lectus fringilla pretium. Quisque
              viverra elit id ligula fringilla, ut fermentum sapien gravida.
              Morbi id commodo ligula. Aenean varius finibus varius. Mauris quam
              arcu, laoreet eget massa vel, rutrum viverra metus. Sed blandit
              ultricies egestas. Quisque interdum semper vehicula. Sed egestas
              augue vel dolor commodo sollicitudin. Nam lacinia semper
              vulputate.
            </p>
            <p className="mt3 flex-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              consequat non orci eget ultricies. Mauris pharetra malesuada
              volutpat. In a sem sit amet lectus fringilla pretium. Quisque
              viverra elit id ligula fringilla, ut fermentum sapien gravida.
              Morbi id commodo ligula. Aenean varius finibus varius. Mauris quam
              arcu, laoreet eget massa vel, rutrum viverra metus. Sed blandit
              ultricies egestas. Quisque interdum semper vehicula. Sed egestas
              augue vel dolor commodo sollicitudin. Nam lacinia semper
              vulputate.
            </p>
          </div>
          <Link href="/">
            <a className="ic-back back-nav w-auto pa3 pb2 pl0">
              <Image src={leftArrow} alt="Back to home" />
              <span className="pl1 ml1">Back</span>
            </a>
          </Link>
        </div>
        <div className="right-side flex flex-column bl bw1">
          <div className="relative flex bb bw1" style={{ height: "320px" }}>
            <Carousel
              selected={project}
              projects={projects}
              nextPage={nextPage}
              prevPage={prevPage}
            />
          </div>
          <div className="flex flex-column flex-1 pa4">
            <h2 className="futura mt0 mb2">Parts</h2>
            <div className="mw4 bb bw1 b--white" />
            <div className="flex-1">
              <p className="mt3 flex-auto">
                Here are the parts and pieces. Everything you would need to
                build this device:
              </p>
              <ul>
                <li>BLE 8 key macro keyboard</li>
                <li>Adafruit Bluefruit M0 Feather board</li>
                <li>2400mAH battery</li>
                <li>3D printed body</li>
              </ul>
            </div>
            <div className="flex items-center justify-between">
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

ProjectPage.getInitialProps = () => ({ projects: projects });

export default ProjectPage;
