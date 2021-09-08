import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";

import Carousel from "../../sections/Carousel";
import leftArrow from "../../public/left-arrow-2.svg";
import projects from "../../data/projects.json";

const GalleryModal = ({ photos, selected }) => {
  const [currentPhoto, setCurrentPhoto] = useState(selected);
  console.log("currentPhoto", selected);
  return (
    <div className="absolute absolute--fill bg-black z-2">
      <div className="flex items-center justify-center pa4">
        <Image src={selected} alt="Photo" width="100%" height="100%" />
      </div>
    </div>
  );
};

const ProjectPage = ({ projects }) => {
  const router = useRouter();
  const { pid } = router.query;
  const project = projects.find((p) => p.id === pid);
  const [showGalleryModal, setShowGalleryModal] = useState();

  const nextPage = (nextProject) => router.push(`/projects/${nextProject.id}`);

  console.log("showGalleryModal");
  return (
    <div className="page white source bg-black relative courier flex flex-column items-center justify-center pa5">
      {showGalleryModal && (
        <GalleryModal photos={project.photos} selected={showGalleryModal} />
      )}
      <div className="layout ba b--white bw1 flex w-100">
        <div className="left-side flex flex-column pa4">
          <h1 className="futura mt0 mb3">{project.name}</h1>
          <div className="mw4 mb3 bb bw1 b--white" />
          <div className="flex flex-1">
            <div className="mw7 pr4 flex-1">
              <p className="mt3 flex-auto">{project.description}</p>
            </div>
            <div className="ml-auto mt3" style={{ width: "80px" }}>
              {project?.images?.length > 0 &&
                project.images.map((image) => (
                  <div
                    onClick={() => setShowGalleryModal(image)}
                    key={image}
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
            />
          </div>
          <div className="flex flex-column flex-1 pa4">
            <div className="flex-1">
              {project?.parts?.length > 0 && (
                <>
                  <h2 className="futura mt0 mb2">Parts</h2>
                  <div className="mw4 bb bw1 b--white" />
                  <p className="mt3 flex-auto">
                    Here are the parts and pieces. Everything you would need to
                    build this device:
                  </p>
                  <ul>
                    {project.parts.map((part) => (
                      <li key={part}>{part}</li>
                    ))}
                  </ul>
                </>
              )}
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
