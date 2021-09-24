import NavigationMenu from "../NavigationMenu";
import Meta from "../Meta";

const Layout = ({ meta, children }) => {
  return (
    <div className="page courier white bg-black relative flex flex-column items-center justify-center pa5">
      <Meta meta={meta} />
      <div className="flex w-100">
        <NavigationMenu />
        <div className="layout flex flex-column flex-row-l ba b--white bw1 flex w-100">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
