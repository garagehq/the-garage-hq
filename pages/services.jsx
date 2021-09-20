import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../public/left-arrow-2.svg";
import officePhoto from "../public/photos/office-style.jpg";

const Header = ({ children }) => {
  return <div className="futura-medium f4 b ttu bb pv3">{children}</div>;
};

const Category = ({ children }) => {
  return <div className="f5 bb pv3">{children}</div>;
};

const ServicesSection = () => {
  return (
    <div className="mw7 mh3 mb5 flex-1">
      <div className="mb5">
        <Header>Hardware</Header>
        <div className="flex">
          <div className="mr3 pr1 w-100">
            <Category>Research & Development</Category>
            <Category>Create Technical Requirements</Category>
            <Category>3D Modeling & Printing</Category>
            <Category>Hardware Selection</Category>
          </div>
          <div
            className="bl br bb b--near-black w-100"
            style={{ maxWidth: "320px" }}
          />
        </div>
      </div>
      <div className="mb5">
        <Header>Software</Header>
        <div className="flex">
          <div className="mr3 pr1 w-100">
            <Category>Engineering System Design</Category>
            <Category>Digital Product Design</Category>
            <Category>Data Relationship Design</Category>
            <Category>Embedded Engineering</Category>
          </div>
          <div
            className="bl br bb b--near-black w-100"
            style={{ maxWidth: "320px" }}
          />
        </div>
      </div>
      <div className="mb5">
        <Header>Engineering Management</Header>
        <div className="flex">
          <div className="mr3 pr1 w-100">
            <Category>Process Refinement</Category>
            <Category>Knowledge Sharing</Category>
            <Category>Hiring & Training</Category>
            <Category>Team Building</Category>
          </div>
          <div
            className="bl br bb b--near-black w-100"
            style={{ maxWidth: "320px" }}
          />
        </div>
      </div>
      <div className="mb5">
        <Header>Cybersecurity</Header>
        <div className="flex">
          <div className="mr3 pr1 w-100">
            <Category>Penetration Testing</Category>
            <Category>Write Technical Requirements</Category>
            <Category>3D Modeling & Printing</Category>
            <Category>Hardware Selection</Category>
          </div>
          <div
            className="bl br bb b--near-black w-100"
            style={{ maxWidth: "320px" }}
          />
        </div>
      </div>
    </div>
  );
};

const ServicesPage = () => {
  return (
    <div className="page white source bg-black relative courier flex flex-column items-center justify-center pa5">
      <div className="layout ba b--white bw1 flex w-100">
        <div className="left-side flex flex-column pa4">
          <h1 className="futura mt3 mb3 mh3">Services</h1>
          <div className="mw4 mb3 bb bw1 b--white mh3" />
          <div className="mw7 mh3 mb5">
            <p className="lh-extra-copy f6 mv0 flex-auto">
              Our engineering process encompasses the full product development
              cycle: discovery, strategy, design and development. We talk to
              stakeholders to really understand the problem and constraints. Our
              process favors practical solutions to build-it-yourself solutions.
              For clients we work with, we provide the following services:
            </p>
          </div>
          <ServicesSection />
          <Link href="/">
            <a className="ic-back back-nav w-auto pl0 mh3">
              <Image src={leftArrow2} alt="Back to home" />
              <span className="pl1 ml1 futura-medium ttu">Back</span>
            </a>
          </Link>
        </div>
        <div className="right-side flex flex-column">
          <div className="flex flex-column flex-1 pv3 ph4">
            <div className="flex-1 flex flex-column pt6 items-center pr4">
              <Image src={officePhoto} alt="Office" />
            </div>
            <div className="flex items-center justify-between mb2 futura-medium ttu">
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

export default ServicesPage;
