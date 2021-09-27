import NavigationMenu from "../NavigationMenu";
import Meta from "../Meta";

const Layout = ({ meta, children }) => {
  return (
    <div className="page courier white bg-black relative flex flex-column items-center justify-center pt3 pb5 pa5-m pa5-l">
      <Meta meta={meta} />
      <div className="flex flex-column flex-row-ns w-100">
        <NavigationMenu />
        <div className="layout flex flex-column flex-row-l bt bb ba-ns b--white bw1 flex w-100">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
