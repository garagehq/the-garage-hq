import { useRouter } from "next/router";
import { useState } from "react";
import Image from "next/image";

import Placeholder from "../components/Placeholder";

const NavLink = ({ children, to }) => {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push(to)}
      className="bg-black ba b--white nav-link ttu pv2 ph3 mb3 tc"
      style={{ width: "120px" }}
    >
      {children}
    </div>
  );
};

const NavigationMenu = () => {
  return (
    <div className="absolute right-1 bottom-1 menu f6 futura-medium mb4">
      <NavLink to="/work">Our Work</NavLink>
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/about">About us</NavLink>
    </div>
  );
};

const MenuButton = ({ showMenu, onClick }) => {
  return (
    <div
      className="futura-medium pointer ba b--white pv2 tc ttu f6"
      onClick={onClick}
      style={{ width: "120px" }}
    >
      {showMenu ? "Close Menu" : "Show Menu"}
    </div>
  );
};

function HomePage() {
  const [showMenu, setShowMenu] = useState(false);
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
          </div>
          <div className="flex futura-medium items-center justify-between mb2 ttu">
            <a className="ic-email pv3 ph4" href="mailto:hello@thegarage.dev">
              hello@thegarage.dev
            </a>
            <a className="ic-phone flex f6 pv3 ph4" href="tel:+16072845348">
              +1-607-BUILD-IT
            </a>
          </div>
        </div>
        <div className="left-side pa4 relative">
          <div className="flex w-100 items-center justify-center">
            <Placeholder />
          </div>
          <div className="absolute bottom-1 right-1">
            <MenuButton
              showMenu={showMenu}
              onClick={() => setShowMenu(!showMenu)}
            />
          </div>
          {showMenu && <NavigationMenu onClose={() => setShowMenu(false)} />}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
