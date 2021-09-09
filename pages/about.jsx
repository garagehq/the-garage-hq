import Link from "next/link";
import Image from "next/image";
import leftArrow2 from "../public/left-arrow-2.svg";
import building from "../public/building.svg";

const About = () => {
  return (
    <div className="page white source bg-black relative courier flex flex-column items-center justify-center pa5">
      <div className="layout ba b--white bw1 flex w-100">
        <div className="left-side flex flex-column pa4">
          <h1 className="futura mt3 mb3 mh3">About Us</h1>
          <div className="mw4 mb3 bb bw1 b--white mh3" />
          <div className="mw7 mh3 flex-1">
            <p className="mt3 flex-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              consequat non orci eget ultricies. Mauris pharetra malesuada
              volutpat. In a sem sit amet lectus fringilla pretium. Quisque
              viverra elit id ligula fringilla, ut fermentum sapien gravida.
              Morbi id commodo ligula. Aenean varius finibus varius. Mauris quam
              arcu, laoreet eget massa vel, rutrum viverra metus. Sed blandit
              ultricies egestas. Quisque interdum semper vehicula. Sed egestas
              augue vel dolor commodo sollicitudin. Nam lacinia semper
              vulputate.
            </p>
            <p className="callout mv4 pv3">
              We help you build your ideas fast - whether it is digital,
              physical or something in between.
            </p>
            <p className="mt3 flex-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              consequat non orci eget ultricies. Mauris pharetra malesuada
              volutpat. In a sem sit amet lectus fringilla pretium. Quisque
              viverra elit id ligula fringilla, ut fermentum sapien gravida.
            </p>
            <p className="mt3 flex-auto">
              In a sem sit amet lectus fringilla pretium. Quisque viverra elit
              id ligula fringilla, ut fermentum sapien gravida. Mauris pharetra
              malesuada volutpat. In a sem sit amet lectus fringilla pretium.
            </p>
          </div>
          <Link href="/">
            <a className="ic-back back-nav w-auto pa3 pb2 pl0 ma3">
              <Image src={leftArrow2} alt="Back to home" />
              <span className="pl1 ml1">Back</span>
            </a>
          </Link>
        </div>
        <div className="right-side flex flex-column">
          <div className="flex flex-column flex-1 pa4">
            <div className="flex-1 flex flex-column pt6 items-center">
              <Image
                src={building}
                alt="Building"
                width="340px"
                height="340px"
              />
            </div>
            <div className="flex items-center justify-between">
              <a className="ic-email" href="mailto:hello@thegarage.dev">
                hello@thegarage.dev
              </a>
              <a className="ic-phone" href="tel:+16072845348">
                +1-607-BUILD-IT
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
