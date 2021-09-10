import { useRouter } from "next/router";
import { useState } from "react";
import projects from "../data/projects.json";

import Placeholder from "../components/Placeholder";

const Menu = () => {
  const router = useRouter();
  return (
    <div className="bg-black absolute right-0 left-0 bottom-0 menu futura">
      <div
        onClick={() => router.push("/about")}
        className="nav-link center tc pa4"
      >
        About us
      </div>
      <div
        onClick={() => router.push("/services")}
        className="nav-link center tc pa4"
      >
        Services
      </div>
      <div
        onClick={() => router.push("/projects")}
        className="nav-link center tc pa4"
      >
        Projects
      </div>
      <div
        onClick={() => router.push("/contact")}
        className="nav-link center tc pa4"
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
            <h2 className="f5 mv0">
              A boutique hardware & software engineering shop.
            </h2>
          </div>
          <div className="flex-1 ph4 relative">
            <div className="bt bw1 pv4">
              <p className="lh-extra-copy f5 mv0 flex-auto">
                The Garage is an engineering studio in the heart of Brooklyn.
                Our team can build your ideas, fast - whether it is digital,
                physical or something in between. We bring our engineering
                practices to every project to build custom electronics and
                creative applications.
              </p>
            </div>
            {showMenu && <Menu />}
          </div>
          <div
            className="pa4 pointer nav"
            onClick={() => setShowMenu(!showMenu)}
          >
            <div className="futura center tc">MENU</div>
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
