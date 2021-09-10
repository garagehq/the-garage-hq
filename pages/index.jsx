import { useRouter } from "next/router";
import { useState } from "react";
import Image from "next/image";
import projects from "../data/projects.json";
import arrowsIcon from "../public/up-arrows.svg";

import Placeholder from "../components/Placeholder";

const Menu = ({ projects }) => {
  const router = useRouter();
  return (
    <div className="bg-black absolute right-0 left-0 bottom-0 menu f6 futura-medium">
      <div
        onClick={() => router.push("/about")}
        className="nav-link center ttu pv3 ph4"
      >
        About us
      </div>
      <div
        onClick={() => router.push(`/projects/${projects[0].id}`)}
        className="nav-link center ttu pv3 ph4"
      >
        Projects
      </div>
      <div
        onClick={() => router.push("/contact")}
        className="nav-link center ttu pv3 ph4"
      >
        Contact us
      </div>
    </div>
  );
};

function HomePage({ projects }) {
  const [showMenu, setShowMenu] = useState(true);
  return (
    <div className="page white source bg-black relative courier flex flex-column items-center justify-center pa5">
      <div className="layout ba b--white bw1 flex flex-row-reverse w-100">
        <div className="right-side flex flex-column bl bw1">
          <div className="pa4">
            <h1 className="f1 futura mt0 mb2">The Garage</h1>
            <h2 className="f6 mv0">
              A boutique hardware & software engineering shop.
            </h2>
          </div>
          <div className="flex-1 ph4 relative">
            <div className="bt bw1 pv4">
              <p className="lh-extra-copy f6 mv0 flex-auto">
                The Garage is an engineering studio in the heart of Brooklyn.
                Our team can build your ideas, fast - whether it is digital,
                physical or something in between. We bring our engineering
                practices to every project to build custom electronics and
                creative applications.
              </p>
            </div>
            {showMenu && <Menu projects={projects} />}
          </div>
          <div className="flex futura-medium items-center justify-between">
            <div
              className="pointer pv3 ph4"
              onClick={() => setShowMenu(!showMenu)}
            >
              <span className="mr1 ttu f6">Menu</span>
              <Image src={arrowsIcon} alt="menu arrows" width="14px" />
            </div>
            <div>
              <a
                className="futura-medium ic-phone flex f6 pv3 ph4"
                href="tel:+16072845348"
              >
                +1-607-BUILD-IT
              </a>
            </div>
          </div>
        </div>
        <div className="left-side pa4 relative">
          <div className="flex w-100 items-center justify-center">
            <Placeholder />
          </div>
        </div>
      </div>
    </div>
  );
}

HomePage.getInitialProps = () => ({ projects: projects });

export default HomePage;
