import NavigationMenu from "../NavigationMenu";
import Meta from "../Meta";

const Layout = ({ meta, children }) => {
  return (
    <div className="page white bg-near-black relative flex flex-column items-center justify-center ph4-ns vh-100">
      <Meta meta={meta} />
      <div className="page-inner flex flex-column flex-row-ns w-100 pv4 vh-100">
        <NavigationMenu />
        <div className="layout flex flex-column flex-row-l items-center bt bb ba-ns b--white-20 flex w-100 h-100 overflow-y-hidden-ns no-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
