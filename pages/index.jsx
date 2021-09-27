import Layout from "../components/layouts/Layout";
import Placeholder from "../components/Placeholder";
import ContactFooter from "../components/ContactFooter";

function HomePage() {
  return (
    <Layout>
      <div className="left-side pa2 pa4-ns relative br-ns bw1">
        <div className="flex items-center justify-center center w-60 w-100-ns pa3">
          <Placeholder />
        </div>
      </div>
      <div className="right-side flex flex-column tc tl-ns">
        <div className="pa3 pa4-ns">
          <h1 className="f1 futura mt0 mb2">The Garage</h1>
          <h2 className="f6-ns mv0 lh-copy">
            A boutique hardware & software engineering shop.
          </h2>
        </div>
        <div className="flex-1 pa3 ph4-ns relative">
          <div className="bt bw1 pv4">
            <p className="lh-extra-copy f6 mv0 flex-auto mb3 tc">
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
