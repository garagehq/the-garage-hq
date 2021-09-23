import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../public/left-arrow-2.svg";
import ContactFooter from "../components/ContactFooter";
import Layout from "../components/layouts/Layout";

const meta = {
  title: "The Garage - Our Values",
  description:
    "At the Garage, we value healthy relationships and challenging work.",
};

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
    <Layout meta={meta}>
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
        <div className="flex flex-column flex-1 ph4">
          <div className="flex-1 flex flex-column pt6 items-center"></div>
          <ContactFooter />
        </div>
      </div>
    </Layout>
  );
};

export default ValuesPage;
