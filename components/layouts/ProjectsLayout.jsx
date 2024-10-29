import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import Carousel from "../sections/Carousel";
import leftArrow2 from "../../public/left-arrow-2.svg";
import projects from "../../data/projects/index.json";
import MarkdownRenderer from "../MarkdownRenderer";
import Layout from "./Layout";

import GalleryModal from "../sections/GalleryModal";
import ContactFooter from "../ContactFooter";

const ProjectPage = ({ meta, project, children }) => {
  const [showGalleryModal, setShowGalleryModal] = useState();

  const nextPage = (nextProject) =>
    router.push(`/projects/${nextProject.slug}`);

  return (
    <Layout meta={meta}>
      {showGalleryModal !== undefined && project.images && (
        <GalleryModal
          images={project.images}
          selected={showGalleryModal}
          onClose={() => setShowGalleryModal(undefined)}
        />
      )}
      <div className="left-side self-start flex flex-column pa3 pa4-ns pb0 h-100 no-scrollbar">
        <h1 className="ibm-plex-sans ttu light-silver mt5 mt3-ns mb3 mh2 mh3-ns">{project?.name}</h1>
        <div className="mw4 mb3 bb b--white-20 mh2 mh3-ns" />
        <div className="flex flex-column flex-row-ns flex-1 mh2 mh3-ns w-100">
          <div className="mw7-ns pr4-ns mb5 flex-1">
            <MarkdownRenderer ast={children} />
          </div>
          <div className="ml-auto mt3" style={{ maxWidth: "80px" }}>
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
                    width={80}
                    height={40}
                  />
                </div>
              ))}
          </div>
        </div>
        <Link href="/projects" passHref>
          <div className="ic-back back-nav w-auto pl0 pv3 mb2 mh3">
            <Image src={leftArrow2} alt="Back to home" />
            <span className="pl1 ml1 ibm-plex-mono light-silver ttu">Back</span>
          </div>
        </Link>
      </div>
      <div className="right-side flex flex-column h-100">
        <div className="relative flex bb b--white-20 bl" style={{ height: "320px" }}>
          {showGalleryModal === undefined && (
            <Carousel
              selected={project}
              projects={projects}
              nextPage={nextPage}
            />
          )}
        </div>
        <div className="flex flex-column flex-1">
          <div className="flex-1 pa4 bl b--white-20">
            <h2 className="ibm-plex-sans light-silver f4 mt3 mb3 ttu">Want to see more?</h2>
            <div className="mw3 mb3 bb b--white-20" />
            <div className="lh-copy mt2 light-silver ibm-plex-sans">
              Don&apos;t be a stranger. Reach out to hear more about our work.
            </div>
          </div>
          <ContactFooter />
        </div>
      </div>
    </Layout>
  );
};

export default ProjectPage;
