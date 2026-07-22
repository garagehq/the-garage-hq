import { useRouter } from "next/router";
import Link from "next/link";
import cx from "classnames";

const NavLink = ({ children, to, exact }) => {
  const router = useRouter();
  // Home ("/") must match EXACTLY — otherwise startsWith("/") marks it active on
  // every page. Section links stay prefix-matched so nested routes highlight.
  const active = exact ? router.pathname === to : router.pathname.startsWith(to);
  return (
    <Link
      href={to}
      className={cx(
        "f7 nav-link ibm-plex-mono ttu light-silver f6 ba b--white-20 ttu pv1 ph2 pv3-ns ph1-ns tc",
        {
          "b--white white z-1": active,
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
      {/* Home link so every page has a clear way back (mobile had none — the
          only route home was a Back link buried at the very bottom of the page). */}
      <NavLink to="/" exact>
        Home
      </NavLink>
      {/* Projects section hidden until content is refreshed
      <NavLink to="/projects">Projects</NavLink>
      */}
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/about">About us</NavLink>
    </div>
  );
};

export default NavigationMenu;
