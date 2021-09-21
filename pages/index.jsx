import Head from "next/head";

import Placeholder from "../components/Placeholder";
import NavigationMenu from "../components/NavigationMenu";
import ContactFooter from "../components/ContactFooter";

function HomePage() {
  return (
    <div className="page white source bg-black relative courier flex flex-column items-center justify-center pa5">
      <Head>
        <title>
          The Garage | A boutique hardware & software engineering shop
        </title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta
          name="description"
          content="A boutique hardware & software engineering shop."
        />
      </Head>
      <div className="layout flex w-100">
        <NavigationMenu />
        <div className="layout ba b--white bw1 flex flex-row-reverse w-100">
          <div className="right-side flex flex-column">
            <div className="pa4">
              <h1 className="f1 futura mt0 mb2">The Garage</h1>
              <h2 className="f6 mv0">
                A boutique hardware & software engineering shop.
              </h2>
            </div>
            <div className="flex-1 ph4 relative">
              <div className="bt bw1 pv4">
                <p className="lh-extra-copy f6 mv0 flex-auto">
                  The Garage is an engineering studio located in the heart of
                  Brooklyn. We are a group of tinkerers building custom
                  solutions and creative applications - digital or physical. We
                  specialize in custom electronics and production-ready software
                  products. Drop us a line to work together. We don&apos;t bite
                  :)
                </p>
              </div>
            </div>
            <ContactFooter />
          </div>
          <div className="left-side pa4 relative br bw1">
            <div className="flex w-100 items-center justify-center">
              <Placeholder />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
