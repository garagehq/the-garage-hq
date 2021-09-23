import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../../public/left-arrow-2.svg";
import clients from "../../data/clients/index.json";
import NavigationMenu from "../../components/NavigationMenu";
import ContactFooter from "../../components/ContactFooter";

const Client = ({ client }) => {
  return (
    <Link href={`/work/${client.slug}`}>
      <a className="db futura-medium f3 pv4 ttu bb">{client.name}</a>
    </Link>
  );
};

const WorkPage = ({ clients }) => {
  return (
    <div className="page white flex source bg-black relative courier pa5">
      <NavigationMenu />
      <div className="layout ba b--white bw1 flex w-100">
        <div className="left-side flex flex-column pa4 pb0">
          <h1 className="futura mt3 mb3 mh3">Work</h1>
          <div className="mw4 mb3 bb bw1 b--white mh3" />
          <div className="flex-1 mw7 mh3 mt5">
            {clients.map((client, index) => (
              <Client client={client} key={index} />
            ))}
          </div>
          <Link href="/">
            <a className="ic-back back-nav w-auto pl0 pv3 mb2 mh3">
              <Image src={leftArrow2} alt="Back to home" />
              <span className="pl1 ml1 futura-medium ttu">Back</span>
            </a>
          </Link>
        </div>
        <div className="right-side flex flex-column">
          <div className="flex-1 flex flex-column pt6 items-center"></div>
          <ContactFooter />
        </div>
      </div>
    </div>
  );
};

WorkPage.getInitialProps = () => ({ clients: clients });

export default WorkPage;
