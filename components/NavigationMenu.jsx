import { useRouter } from "next/router";
import cx from "classnames";

const NavLink = ({ children, to }) => {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push(to)}
      className={cx(
        "nav-link futura-medium bg-black light-silver f6 ba b--light-silver ttu pv1 ph2 pv3-ns ph1-ns tc",
        {
          "b--white white z-1": router.pathname.startsWith(to),
        }
      )}
    >
      {children}
    </div>
  );
};

const NavigationMenu = () => {
  return (
    <div className="navigation-menu flex mt2">
      <NavLink to="/projects">Projects</NavLink>
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/about">About us</NavLink>
    </div>
  );
};

export default NavigationMenu;
