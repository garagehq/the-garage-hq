import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";

import Carousel from "../../sections/Carousel";
import leftArrow2 from "../../public/left-arrow-2.svg";
import projects from "../../data/projects.json";
import NavigationMenu from "../../components/NavigationMenu";

import GalleryModal from "../../sections/GalleryModal";

const ProjectPage = ({ projects }) => {
  const router = useRouter();
  const { pid } = router.query;
  const project = projects.find((p) => p.id === pid);
  const [showGalleryModal, setShowGalleryModal] = useState();

  const nextPage = (nextProject) => router.push(`/projects/${nextProject.id}`);

  return (
    <div className="page white source bg-black relative courier flex pa5">
      {showGalleryModal !== undefined && project.images && (
        <GalleryModal
          images={project.images}
          selected={showGalleryModal}
          onClose={() => setShowGalleryModal(undefined)}
        />
      )}
      <NavigationMenu />
      <div className="layout ba b--white bw1 flex w-100">
        <div className="left-side flex flex-column pa4 pb0 br bw1">
          <h1 className="futura mt3 mb3 mh3">{project.name}</h1>
          <div className="mw4 mb3 bb bw1 b--white mh3" />
          <div className="flex flex-1 mh3">
            <div className="mw7 pr4 flex-1">
              <p className="mt3 flex-auto">
                <ReactMarkdown>{project.description}</ReactMarkdown>
              </p>
            </div>
            <div className="ml-auto mt3" style={{ width: "80px" }}>
              {project?.images?.length > 0 &&
                project.images.map((image, index) => (
                  <div
                    key={index}
                    onClick={() => setShowGalleryModal(index)}
                    className="flex thumbnail mb2"
                  >
                    <Image
                      src={image}
                      className="object-fit"
                      alt="Photo"
                      width="80px"
                      height="40px"
                    />
                  </div>
                ))}
            </div>
          </div>
          <Link href="/projects">
            <a className="ic-back back-nav w-auto pl0 pv3 mb2 mh3">
              <Image src={leftArrow2} alt="Back to home" />
              <span className="pl1 ml1 futura-medium ttu">Back</span>
            </a>
          </Link>
        </div>
        <div className="right-side flex flex-column">
          <div className="relative flex bb bw1" style={{ height: "320px" }}>
            {showGalleryModal === undefined && (
              <Carousel
                selected={project}
                projects={projects}
                nextPage={nextPage}
              />
            )}
          </div>
          <div className="flex flex-column flex-1">
            <div className="flex-1 pa4">
              {project?.parts?.length > 0 && (
                <>
                  <h2 className="futura f3 mt0 mb2">Parts</h2>
                  <div className="mw4 bb bw1 b--white" />
                  <p className="mt3 flex-auto">
                    Here are the parts and pieces. Everything you would need to
                    build this device:
                  </p>
                  <ul className="ph3">
                    {project.parts.map((part) => (
                      <li key={part}>{part}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <div className="flex f6 futura-medium mb2 items-center justify-between ttu">
              <a className="ic-email pv3 ph4" href="mailto:hello@thegarage.dev">
                hello@thegarage.dev
              </a>
              <a className="ic-phone pv3 ph4" href="tel:+16072845348">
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
