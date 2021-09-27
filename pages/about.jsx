import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../public/left-arrow-2.svg";
import buildingPhoto from "../public/photos/building.png";
import cyrilPhoto from "../public/photos/cyril.jpg";
import nikoPhoto from "../public/photos/niko.jpg";
import Layout from "../components/layouts/Layout";
import ContactFooter from "../components/ContactFooter";

const AboutSection = () => {
  return (
    <div className="mw7 mh3 mb4">
      <p className="mt3 flex-auto">
        The Garage is a boutique engineering shop created by Niko Lazaris and
        Cyril Engmann based in Brooklyn.
      </p>
      <p className="mt3 flex-auto">
        We partner with companies that we are excited about pushing forward
        their product development. We build creative applications － digital or
        physical. Our team brings the full stack experience to every project
        with years of experience in software & hardware products.
      </p>
    </div>
  );
};

const PhotoSection = () => {
  return (
    <div className="mw7 mh3 flex-1">
      <div className="flex flex-column flex-row-l">
        <div className="mb4 mr3-l">
          <div style={{ maxWidth: "310px", maxHeight: "310px" }}>
            <Image src={nikoPhoto} alt="Niko Lazaris" />
          </div>
          <div className="futura-medium pv2 mt2 f6 ttu">
            Niko Lazaris － Partner
          </div>
        </div>
        <div className="mb4 ml4-l">
          <div style={{ maxWidth: "310px", maxHeight: "310px" }}>
            <Image src={cyrilPhoto} alt="Cyril Engmann" />
          </div>
          <div className="futura-medium pv2 mt2 f6 ttu">
            Cyril Engmann － Partner
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => {
  return (
    <Layout>
      <div className="left-side flex flex-column pa2 pa4-ns pb0">
        <h1 className="futura ma3">About Us</h1>
        <div className="mw4 mb3 bb bw1 b--white mh3" />
        <AboutSection />
        <PhotoSection />
        <Link href="/">
          <a className="ic-back back-nav w-auto pl0 pv3 mb2 mh3">
            <Image src={leftArrow2} alt="Back to home" />
            <span className="pl1 ml1 futura-medium ttu">Back</span>
          </a>
        </Link>
      </div>
      <div className="right-side flex flex-column">
        <div className="flex flex-column flex-1 ph4">
          <div className="flex-1 flex flex-column items-center pt6 mt3 pb3 mr4">
            <Image
              src={buildingPhoto}
              alt="Building"
              width="280px"
              height="280px"
            />
          </div>
          <ContactFooter />
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
