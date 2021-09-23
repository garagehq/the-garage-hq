import NavigationMenu from "../NavigationMenu";
import Meta from "../Meta";

const Layout = ({ meta, children }) => {
  return (
    <div className="page white source bg-black relative courier flex flex-column items-center justify-center pa5">
      <Meta meta={meta} />
      <div className="layout flex w-100">
        <NavigationMenu />
        <div className="layout ba b--white bw1 flex w-100">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
