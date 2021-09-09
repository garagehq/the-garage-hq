import { useRouter } from "next/router";
import projects from "../data/projects.json";

import Carousel from "../sections/Carousel";

function HomePage({ projects }) {
  const router = useRouter();
  return (
    <div className="page white source bg-black relative courier flex flex-column items-center justify-center pa5">
      <div className="layout ba b--white bw1 flex flex-row-reverse w-100">
        <div className="right-side flex flex-column pa4 bl bw1">
          <h1 className="futura mt0 mb2">The Garage</h1>
          <h2 className="mb4 mt0">
            A boutique hardware & software engineering shop.
          </h2>
          <div className="w-100 bb bw1 b--white" />
          <p
            className="ic-see-more mt3 flex-auto"
            onClick={() => router.push("/about")}
          >
            The Garage is an engineering studio located in the heart of
            Brooklyn. Our team can help you build your ideas, fast - whether it
            is digital, physical or something in between. We specialize in
            custom electronics and creative applications. We know what it takes
            to build and finish new products and can help you get there quickly.{" "}
          </p>
          <div className="flex items-center justify-between">
            <a className="ic-email" href="mailto:hello@thegarage.dev">
              hello@thegarage.dev
            </a>
            <a className="ic-phone" href="tel:+16072845348">
              +1-607-BUILD-IT
            </a>
          </div>
        </div>
        <div className="left-side pa4 relative">
          <Carousel projects={projects} />
        </div>
      </div>
    </div>
  );
}

HomePage.getInitialProps = () => ({ projects: projects });

export default HomePage;
