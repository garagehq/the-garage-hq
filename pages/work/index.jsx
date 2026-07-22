import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../../public/left-arrow-2.svg";
import clients from "../../data/clients/index.json";
import Layout from "../../components/layouts/Layout";
import ContactFooter from "../../components/ContactFooter";

const meta = {
  title: "The Garage - Our Work",
};

const Client = ({ client }) => {
  return (
    <Link href={`/work/${client.slug}`}>
      <div className="db futura-medium f3 pv4 ttu bb">{client.name}</div>
    </Link>
  );
};

const WorkPage = ({ clients }) => {
  return (
    <Layout meta={meta}>
      <div className="left-side flex flex-column pa2 pa4-ns pb0-ns">
        <h1 className="futura ma3">Work</h1>
        <div className="mw4 mb3 bb bw1 b--white mh3" />
        <div className="flex-1 mw7 mh3 mt5">
          {clients.map((client, index) => (
            <Client client={client} key={index} />
          ))}
        </div>
        <Link href="/">
          <div className="ic-back back-nav w-auto pl0 pv3 mb2 mh3">
            <Image src={leftArrow2} alt="Back to home" />
            <span className="pl1 ml1 futura-medium ttu">Back</span>
          </div>
        </Link>
      </div>
      <div className="right-side flex flex-column">
        <div className="flex-1 flex flex-column pt6 items-center"></div>
        <ContactFooter />
      </div>
    </Layout>
  );
};

export function getStaticProps() {
  return { props: { clients } };
}

export default WorkPage;
