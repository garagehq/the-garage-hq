import projects from "../data/projects.json";

import Carousel from "../sections/Carousel";

function HomePage({ projects }) {
  return (
    <div className="page white source bg-black relative courier flex flex-column items-center justify-center pa5">
      <div className="layout ba b--white bw1 flex flex-row-reverse w-100">
        <div className="right-side flex flex-column pa4 bl bw1">
          <h1 className="futura mt0 mb2">The Garage</h1>
          <h2 className="mb4 mt0">
            A boutique hardware & software engineering shop.
          </h2>
          <div className="w-100 bb bw1 b--white" />
          <p className="mt3 flex-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            consequat non orci eget ultricies. Mauris pharetra malesuada
            volutpat. In a sem sit amet lectus fringilla pretium. Quisque
            viverra elit id ligula fringilla, ut fermentum sapien gravida. Morbi
            id commodo ligula. Aenean varius finibus varius. Mauris quam arcu,
            laoreet eget massa vel, rutrum viverra metus. Sed blandit ultricies
            egestas. Quisque interdum semper vehicula. Sed egestas augue vel
            dolor commodo sollicitudin. Nam lacinia semper vulputate.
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
