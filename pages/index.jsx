import Layout from "../components/layouts/Layout";
import ContactFooter from "../components/ContactFooter";
import STLViewer from "../components/STLViewer";

function HomePage() {
  return (
    <Layout>
      <div className="ibm-plex-sans left-side relative h-100">
        <div className="flex items-center justify-center center w-60 w-100-ns overflow-hidden">
          <STLViewer url="./logo.stl" />
        </div>
      </div>
      <div className="right-side flex flex-column tl-ns h-100 ">
        <div className="pa3 pa4-ns bl b--white-20">
          <h1 className="mt4 mb1 ibm-plex-sans-bold ttu light-silver">The Garage</h1>
          <h2 className="f5-ns mv0 lh-copy ibm-plex-sans light-silver">
            A boutique hardware & software engineering shop.
          </h2>
        </div>
        <div className="flex-1 ph4-ns relative bl b--white-20">
          <div className="bt b--white-20 pv4">
            <p className="lh-extra-copy f5 mv0 flex-auto mb3 ibm-plex-sans light-silver">
              The Garage is an engineering studio located in the heart of
              Brooklyn. We are a group of tinkerers building custom solutions
              and creative applications - digital or physical. We specialize in
              custom electronics and production-ready software products. Drop us
              a line to work together.
            </p>
          </div>
        </div>
        <ContactFooter />
      </div>
    </Layout>
  );
}

export default HomePage;
