import { useEffect, useState } from "react";
import cx from "classnames";
import Image from "next/image";
import Link from "next/link";
import leftArrow from "../public/left-arrow.svg";
import rightArrow from "../public/right-arrow.svg";
import rightArrow2 from "../public/right-arrow-2.svg";
import placeholder from "../public/placeholder.svg";

const Dot = ({ active, onClick }) => {
  return (
    <div onClick={onClick} className={cx("dot mt2", { active: active })} />
  );
};

const DotsNav = ({ step, projects, onSelect }) => {
  return (
    <div className="flex justify-center">
      {projects.map((project, index) => (
        <Dot
          key={index}
          active={step === index}
          onClick={() => onSelect(index)}
        />
      ))}
    </div>
  );
};

const ArrowsNav = ({ onNext, onPrev }) => {
  return (
    <div className="flex justify-between items-center flex-1">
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
    <div className="f6 flex items-center justify-center i">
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

const Overlay = ({ step, projects, onNext, onPrev, selected, onSelect }) => {
  return (
    <div
      className={`absolute absolute--fill flex flex-column ${
        selected ? "pa3" : "pa4"
      }`}
    >
      <DotsNav onSelect={onSelect} step={step} projects={projects} />
      <ArrowsNav onNext={onNext} onPrev={onPrev} />
      <div className={selected ? "pa3" : ""}>
        {!selected && <TitleNav project={projects[step]} />}
      </div>
    </div>
  );
};

function Carousel({ selected, projects, nextPage }) {
  const [step, setStep] = useState(0);

  const onNext = () => {
    const increment = step < projects.length - 1 ? step + 1 : 0;
    nextPage && nextPage(projects[increment]);
    setStep(increment);
  };

  const onPrev = () => {
    const decrement = step > 0 ? step - 1 : projects.length - 1;
    nextPage && nextPage(projects[decrement]);
    setStep(decrement);
  };

  const onSelect = (index) => {
    nextPage && nextPage(projects[index]);
    setStep(index);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      onNext();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      onPrev();
    }
  };

  useEffect(() => {
    if (selected) {
      const index = projects.findIndex((el) => el.id === selected.id);
      setStep(index);
    }
  }, [selected, projects]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  return (
    <>
      <Overlay
        step={step}
        projects={projects}
        selected={selected}
        onNext={onNext}
        onPrev={onPrev}
        onSelect={onSelect}
      />
      <div className="flex w-100 items-center justify-center">
        <Image src={placeholder} alt="Placeholder" />
      </div>
    </>
  );
}

export default Carousel;
