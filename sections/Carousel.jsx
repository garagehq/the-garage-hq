import { useState } from "react";
import cx from "classnames";
import Image from "next/image";
import Link from "next/link";
import leftArrow from "../public/left-arrow.svg";
import rightArrow from "../public/right-arrow.svg";
import rightArrow2 from "../public/right-arrow-2.svg";

const Dot = ({ active }) => {
  return <div className={cx("dot", { active: active })} />;
};

const DotsNav = ({ step, projects }) => {
  return (
    <div className="pa4 flex justify-center">
      {projects.map((project, index) => (
        <Dot key={project} active={step === index} />
      ))}
    </div>
  );
};

const ArrowsNav = ({ onNext, onPrev }) => {
  return (
    <div className="pa4 flex justify-between items-center flex-1">
      <button className="reset left-arrow" onClick={onPrev}>
        <Image src={leftArrow} alt="Back arrow" />
      </button>
      <button className="reset right-arrow" onClick={onNext}>
        <Image src={rightArrow} alt="Next arrow" />
      </button>
    </div>
  );
};

const TitleNav = ({ project }) => {
  return (
    <div className="f6 flex items-center justify-center pa4 i">
      <Link href={`/projects/${project.id}`}>
        <a className="flex items-center">
          <div className="mr2">{project.name}</div>
          <Image src={rightArrow2} alt="Go to page" />
        </a>
      </Link>
    </div>
  );
};

const Overlay = ({ step, projects, onNext, onPrev }) => {
  return (
    <div className="absolute absolute--fill flex flex-column">
      <DotsNav step={step} projects={projects} />
      <ArrowsNav onNext={onNext} onPrev={onPrev} />
      <TitleNav project={projects[step]} />
    </div>
  );
};

function Carousel({ projects }) {
  const [step, setStep] = useState(0);

  const onNext = () => setStep(Math.min(step + 1, projects.length - 1));
  const onPrev = () => setStep(Math.max(step - 1, 0));

  return (
    <>
      <Overlay
        step={step}
        projects={projects}
        onNext={onNext}
        onPrev={onPrev}
      />
      <div className="flex w-100 items-center justify-center">X</div>
    </>
  );
}

export default Carousel;
