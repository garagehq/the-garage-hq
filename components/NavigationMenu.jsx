import { useRouter } from "next/router";
import cx from "classnames";

const NavLink = ({ children, to }) => {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push(to)}
      className={cx(
        "nav-link futura-medium bg-black light-silver f6 ba b--light-silver ttu pv3 ph1 tc",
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
    <div className="navigation-menu flex mt2" style={{ marginLeft: "-34px" }}>
      <NavLink to="/work">Work</NavLink>
      <NavLink to="/projects">Projects</NavLink>
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/about">About us</NavLink>
    </div>
  );
};

export default NavigationMenu;
