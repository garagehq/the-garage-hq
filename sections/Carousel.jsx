import { useEffect, useState } from "react";
import cx from "classnames";
import Image from "next/image";
import Link from "next/link";
import leftArrow from "../public/left-arrow.svg";
import rightArrow from "../public/right-arrow.svg";
import rightArrow2 from "../public/right-arrow-2.svg";

const Dot = ({ active }) => {
  return <div className={cx("dot mt2", { active: active })} />;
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
        <a className="title-nav flex items-center pa3">
          <div className="mr2">{project.name}</div>
          <div style={{ width: "18px" }}>
            <Image src={rightArrow2} alt="Go to page" />
          </div>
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

function Carousel({ selected, projects }) {
  const [step, setStep] = useState(0);

  const onNext = () => setStep(step < projects.length - 1 ? step + 1 : 0);
  const onPrev = () => setStep(step > 0 ? step - 1 : projects.length - 1);

  useEffect(() => {
    if (selected) {
      const index = projects.findIndex((el) => el.id === selected.id);
      setStep(index);
    }
  }, [selected, projects]);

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
