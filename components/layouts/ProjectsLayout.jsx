import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";

import Carousel from "../sections/Carousel";
import leftArrow2 from "../../public/left-arrow-2.svg";
import projects from "../../data/projects/index.json";
import NavigationMenu from "../NavigationMenu";
import MarkdownRenderer from "../MarkdownRenderer";

import GalleryModal from "../sections/GalleryModal";
import ContactFooter from "../ContactFooter";

const ProjectPage = ({ meta, project, children }) => {
  const [showGalleryModal, setShowGalleryModal] = useState();

  const nextPage = (nextProject) =>
    router.push(`/projects/${nextProject.slug}`);

  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta property="og:title" content={meta.title} key="title" />
        <meta property="og:description" content={meta.description} />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:url" content={meta.url} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={meta.image} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
      </Head>
      <div className="page courier white bg-black relative flex flex-column items-center justify-center pa5">
        {showGalleryModal !== undefined && project.images && (
          <GalleryModal
            images={project.images}
            selected={showGalleryModal}
            onClose={() => setShowGalleryModal(undefined)}
          />
        )}
        <div className="flex w-100">
          <NavigationMenu />
          <div className="layout flex flex-column flex-row-l ba b--white bw1 flex w-100">
            <div className="left-side flex flex-column pa4 pb0 br bw1">
              <h1 className="futura mt3 mb3 mh3">{project?.name}</h1>
              <div className="mw4 mb3 bb bw1 b--white mh3" />
              <div className="flex flex-1 mh3">
                <div className="mw7 pr4 mb5 flex-1">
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
                    Don&apos;t be a stranger. Reach out to hear more about our
                    work.
                  </div>
                </div>
                <ContactFooter />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectPage;
