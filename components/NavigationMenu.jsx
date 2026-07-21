import { useRouter } from "next/router";
import Link from "next/link";
import cx from "classnames";

const NavLink = ({ children, to }) => {
  const router = useRouter();
  return (
    <Link
      href={to}
      className={cx(
        "f7 nav-link ibm-plex-mono ttu light-silver f6 ba b--white-20 ttu pv1 ph2 pv3-ns ph1-ns tc",
        {
          "b--white white z-1": router.pathname.startsWith(to),
        }
      )}
    >
      {children}
    </Link>
  );
};

const NavigationMenu = () => {
  return (
    <div className="navigation-menu flex mt2">
      {/* Projects section hidden until content is refreshed
      <NavLink to="/projects">Projects</NavLink>
      */}
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/about">About us</NavLink>
    </div>
  );
};

export default NavigationMenu;
