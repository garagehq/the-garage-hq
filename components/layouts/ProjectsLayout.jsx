import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import Carousel from "../sections/Carousel";
import leftArrow2 from "../../public/left-arrow-2.svg";
import projects from "../../data/projects.json";
import NavigationMenu from "../NavigationMenu";
import MarkdownRenderer from "../MarkdownRenderer";

import GalleryModal from "../sections/GalleryModal";
import ContactFooter from "../ContactFooter";
import NotFound from "../../pages/404";

const ProjectPage = ({ project, children }) => {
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
          <h1 className="futura mt3 mb3 mh3">{project?.name}</h1>
          <div className="mw4 mb3 bb bw1 b--white mh3" />
          <div className="flex flex-1 mh3">
            <div className="mw7 pr4 flex-1">
              <MarkdownRenderer ast={children} />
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
              <h2 className="futura-medium f3 mt3 mb3 ttu">
                Want to see more?
              </h2>
              <div className="mw4 mb3 bb bw1 b--white" />
              <div className="lh-copy mt2">
                Don&apos;t be a stranger. Reach out to hear more about our work.
              </div>
              <button className="btn-primary mt4">Get in touch</button>
            </div>
            <ContactFooter />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
