import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../public/left-arrow-2.svg";

const ValuesSection = () => {
  return (
    <div className="mw7 mh3 flex-1">
      <div className="subheader mb3">Our Values</div>
      <div className="callout">
        We value healthy relationships and challenging work.
      </div>
    </div>
  );
};

const ValuesPage = () => {
  return (
    <div className="page white source bg-black relative courier flex flex-column items-center justify-center pa5">
      <div className="layout ba b--white bw1 flex w-100">
        <div className="left-side flex flex-column pa4 pb0">
          <h1 className="futura mt3 mb3 mh3">About Us</h1>
          <div className="mw4 mb3 bb bw1 b--white mh3" />
          <ValuesSection />
          <Link href="/">
            <a className="ic-back back-nav w-auto pl0 pv3 mb2 mh3">
              <Image src={leftArrow2} alt="Back to home" />
              <span className="pl1 ml1 futura-medium ttu">Back</span>
            </a>
          </Link>
        </div>
        <div className="right-side flex flex-column">
          <div className="flex flex-column flex-1 pv3 ph4">
            <div className="flex-1 flex flex-column pt6 items-center"></div>
            <div className="flex items-center mb2 justify-between futura-medium ttu">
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

export default ValuesPage;
