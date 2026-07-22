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
    <div className="mw7 mh3 mb4 ibm-plex-sans light-silver">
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
            <Image src={nikoPhoto} alt="Niko Lazaris" width={240} height={240} />
          </div>
          <div className="ibm-plex-mono light-silver pv2 mt2 f6 ttu">
            Niko Lazaris － Partner
          </div>
        </div>
        <div className="mb4 ml4-l">
          <div style={{ maxWidth: "310px", maxHeight: "310px" }}>
            <Image src={cyrilPhoto} alt="Cyril Engmann" width={240} height={240} />
          </div>
          <div className="ibm-plex-mono light-silver pv2 mt2 f6 ttu">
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
      <div className="left-side flex flex-column pa2 pt4-ns ph4 pb0 h-100">
        <h1 className="ibm-plex-sans ttu light-silver ma3">About Us</h1>
        <div className="mw4 mb3 bb b--white-20 mh3" />
        <AboutSection />
        <PhotoSection />
        <Link href="/" passHref>
          <div className="ic-back back-nav w-auto pl0 pv3 mb2 mh3">
            <Image src={leftArrow2} alt="Back to home" />
            <span className="pl1 ml1 ibm-plex-mono light-silver ttu">Back</span>
          </div>
        </Link>
      </div>
      <div className="right-side flex flex-column h-100">
        <div className="flex flex-column flex-1 ph4">
          <div className="flex-1 flex flex-column items-center pt4 pt6-ns mt3 pb3 mr3 mr4-ns">
            <Image
              src={buildingPhoto}
              alt="Building"
              width={280}
              height={280}
            />
          </div>
          <ContactFooter />
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
