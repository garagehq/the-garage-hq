import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../public/left-arrow-2.svg";
import NavigationMenu from "../components/NavigationMenu";
import lampPhoto from "../public/photos/lamp.jpg";

const NotFound = () => {
  return (
    <div className="page white flex source bg-black relative courier pa5">
      <NavigationMenu />
      <div className="layout ba b--white bw1 flex w-100">
        <div className="left-side flex flex-column pa4 pb0">
          <div className="mt4 mh3">
            <div className="futura-medium i f6 ttu">404 - Oh no!</div>
            <div className="futura-medium ttu f2 mv2">
              You found an empty room.
            </div>
            <div className="mt1 f6 mb4">
              This is where we keep some random stuff.
            </div>
            <div style={{ width: "260px" }}>
              <Image src={lampPhoto} alt="lamp" />
            </div>
          </div>
          <div className="flex-1" />
          <Link href="/">
            <a className="ic-back back-nav w-auto pl0 pv3 mb2 mh3">
              <Image src={leftArrow2} alt="Back to home" />
              <span className="pl1 ml1 futura-medium ttu">Back Home</span>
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

export default NotFound;
