import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../public/left-arrow-2.svg";
import officePhoto from "../public/photos/office-style.jpg";
import Layout from "../components/layouts/Layout";
import ContactFooter from "../components/ContactFooter";

const meta = {
  title: "The Garage - Services",
  description:
    "Our engineering process encompasses the full product development cycle － discovery, strategy, design and development.",
};

const Header = ({ children }) => {
  return <div className="ibm-plex-sans light-silver f4 b ttu bb b--white-20 pv3">{children}</div>;
};

const Category = ({ children }) => {
  return <div className="f6 ibm-plex-sans light-silver bb b--white-20 pv3">{children}</div>;
};

const ImageSection = () => {
  return (
    <div
      className="dn db-ns bl br bb b--near-black w-100"
      style={{ maxWidth: "320px" }}
    />
  );
};

const ServicesSection = () => {
  return (
    <div className="mw7 mh3 mb4 mb5-ns flex-1">
      <div className="mb4 mb5-ns">
        <Header>Hardware Development</Header>
        <div className="flex">
          <div className="mr3-ns pr1-ns w-100">
            <Category>Research & Development</Category>
            <Category>Draft Requirements</Category>
            <Category>3D Modeling & Printing</Category>
            <Category>Hardware Selection</Category>
            <Category>Embedded Engineering</Category>
          </div>
          <ImageSection />
        </div>
      </div>
      <div className="mb4 mb5-ns">
        <Header>Software Development</Header>
        <div className="flex">
          <div className="mr3-ns pr1-ns w-100">
            <Category>Frontend & Backend Development</Category>
            <Category>Custom Architecture Solutions</Category>
            <Category>Services Management</Category>
            <Category>JavaScript / Node / React</Category>
            <Category>User Testing & Support</Category>
          </div>
          <ImageSection />
        </div>
      </div>
      <div className="mb4 mb5-ns">
        <Header>Cybersecurity & Reverse Engineering</Header>
        <div className="flex">
          <div className="mr3-ns pr1-ns w-100">
            <Category>Hardware & Firmware Reverse Engineering</Category>
            <Category>Binary Analysis & Vulnerability Research</Category>
            <Category>Embedded Device Security Assessments</Category>
            <Category>RFID & Wireless Security</Category>
            <Category>Penetration Testing & Red Teaming</Category>
          </div>
          <ImageSection />
        </div>
      </div>
      <div className="mb4 mb5-ns">
        <Header>Engineering Management</Header>
        <div className="flex">
          <div className="mr3-ns pr1-ns w-100">
            <Category>Process Refinement</Category>
            <Category>Development Strategy</Category>
            <Category>Knowledge Sharing</Category>
            <Category>Hiring & Training</Category>
          </div>
          <ImageSection />
        </div>
      </div>
    </div>
  );
};

const ServicesPage = () => {
  return (
    <Layout meta={meta}>
      <div className="left-side self-start flex flex-column pa2 pt4-ns ph4-ns pb0 overflow-y-auto-ns no-scrollbar h-100">
        <h1 className="ibm-plex-sans ttu light-silver mh3 mt4 mb2 ma3-ns">Services</h1>
        <div className="mw4 mb3 bb b--white-20 mh3" />
        <div className="mw7 mh3 mb4 mb5-ns">
          <p className="lh-extra-copy ibm-plex-sans light-silver f6 mv0 flex-auto">
            Our engineering process encompasses the full product development
            cycle － discovery, strategy, design and development. We talk to
            stakeholders to really understand the problem and constraints. Our
            process favors practical solutions to build-it-yourself solutions.
            For clients we work with, we provide the following services:
          </p>
        </div>
        <ServicesSection />
        <Link href="/" passHref>
          <div className="ic-back back-nav w-auto pl0 mh3 mb2 pv3">
            <Image src={leftArrow2} alt="Back to home" />
            <span className="pl1 ml1 ibm-plex-mono light-silver ttu">Back</span>
          </div>
        </Link>
      </div>
      <div className="right-side flex flex-column h-100">
        <div className="flex flex-column flex-1">
          <div className="flex-1 flex flex-column pt4 pt6-ns items-center pa3 pr6-ns mb4 mb0-ns">
            <Image src={officePhoto} alt="Office" />
          </div>
          <ContactFooter />
        </div>
      </div>
    </Layout>
  );
};

export default ServicesPage;
